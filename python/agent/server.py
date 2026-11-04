import base64
import json
import os
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

from agent.avatars import AVATARS
from agent.live import github_note, warm
from agent.llm import complete, config, configured, stream_events
from agent.voice import _eleven_chunks, provider, speak


def _load_env():
    roots = [
        Path(__file__).resolve().parents[2],
        Path(__file__).resolve().parents[1],
    ]
    for root in roots:
        path = root / ".env"
        if not path.exists():
            continue
        for line in path.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


_load_env()
warm()

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_methods=["POST", "GET"],
    allow_headers=["*"],
)


class Turn(BaseModel):
    role: str = "user"
    content: str = ""


class Talk(BaseModel):
    avatar: str = "ayush"
    message: str = ""
    history: list[Turn] = Field(default_factory=list)


@app.get("/health")
def health():
    settings = config()
    return {
        "ok": True,
        "llm": configured(),
        "llm_provider": settings["provider"],
        "llm_model": settings["model"],
        "voice": provider(),
        "avatars": list(AVATARS),
    }


@app.post("/talk")
def talk(body: Talk):
    avatar = body.avatar.strip().lower() or "room"
    message = body.message.strip()
    if avatar != "room" and avatar not in AVATARS:
        return _error(400, "That voice is not in the cast.")
    if not message:
        return _error(400, "Ask a question.")
    try:
        reply, scene, show, speaker = complete(
            avatar,
            message,
            [turn.model_dump() for turn in body.history],
        )
    except RuntimeError as error:
        return _error(503, str(error))
    audio, voice, voice_error = speak(speaker, reply)
    return {
        "reply": reply,
        "scene": scene,
        "show": show,
        "audio": audio,
        "avatar": speaker,
        "voice": voice,
        "voice_error": voice_error,
    }


@app.post("/talk/stream")
def talk_stream(body: Talk):
    avatar = body.avatar.strip().lower() or "room"
    message = body.message.strip()
    if avatar != "room" and avatar not in AVATARS:
        return _error(400, "That voice is not in the cast.")
    if not message:
        return _error(400, "Ask a question.")
    history = [turn.model_dump() for turn in body.history]

    def generate():
        speech = None
        try:
            for event in stream_events(avatar, message, history, github_note(block=False)):
                if event["type"] == "speech":
                    speech = event
                    continue
                yield json.dumps(event, ensure_ascii=False) + "\n"
            if not speech:
                return
            try:
                for chunk in _eleven_chunks("ayush", speech["say"]):
                    yield json.dumps({"type": "audio", "b64": base64.b64encode(chunk).decode()}) + "\n"
                voice_error = None
            except RuntimeError as error:
                voice_error = str(error)
            yield json.dumps({
                "type": "done",
                "say": speech["say"],
                "voice": speech["voice"],
                "scene": speech["scene"],
                "show": speech["show"],
                "voice_error": voice_error,
            }, ensure_ascii=False) + "\n"
        except RuntimeError as error:
            yield json.dumps({"type": "error", "error": str(error)}) + "\n"

    return StreamingResponse(generate(), media_type="application/x-ndjson")


def _error(status, message):
    from fastapi.responses import JSONResponse
    return JSONResponse({"error": message}, status_code=status)
