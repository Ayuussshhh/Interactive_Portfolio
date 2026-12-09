import json
import os
import re
import urllib.error
import urllib.request

from agent.avatars import AVATARS
from agent.knowledge import RECORD


def config():
    return {
        "provider": os.environ.get("LLM_PROVIDER", "openai").strip().lower() or "openai",
        "key": (
            os.environ.get("LLM_API_KEY", "").strip()
            or os.environ.get("OPENAI_API_KEY", "").strip()
        ),
        "base_url": (
            os.environ.get("LLM_BASE_URL", "").strip()
            or os.environ.get("OPENAI_BASE_URL", "").strip()
            or "https://api.openai.com/v1"
        ).rstrip("/"),
        "model": (
            os.environ.get("LLM_MODEL", "").strip()
            or os.environ.get("OPENAI_MODEL", "").strip()
            or "gpt-4o-mini"
        ),
    }


def configured():
    return bool(config()["key"])


def complete(avatar_id, message, history):
    settings = config()
    if not settings["key"]:
        raise RuntimeError("LLM_API_KEY is not set. The voices need a model key before they can think.")

    preferred = avatar_id if avatar_id in AVATARS else "room"
    cast = "\n".join(
        f"- {key}: {avatar['duty']}"
        for key, avatar in AVATARS.items()
    )
    if preferred == "room":
        casting = (
            "Choose the one voice that should answer this turn. "
            "voice must be situation, decision, work, or ayush."
        )
    else:
        casting = (
            f"The visitor is speaking to {preferred}. "
            f"voice must be {preferred}."
        )
    system = (
        "Four voices share one conversation in Ayush Agrawal's portfolio.\n"
        f"{cast}\n\n"
        f"{casting}\n"
        "You are speaking aloud. Answer the last thing the visitor said, in character.\n"
        "The record is your only source of facts. Use it. Do not recite it, "
        "and do not walk through it in order.\n"
        "If the record does not contain the answer, say so in one sentence. "
        "Do not guess a number, a date, a teammate, a client name, or a motive.\n"
        "Do not say you are a language model.\n"
        "Return one JSON object and nothing else, in this shape:\n"
        '{"say":"the spoken answer","voice":"decision","scene":"hunch","show":["hunch"]}\n'
        "say is three or four spoken sentences, under 90 words, no lists. "
        "A hiring question needs the method and two concrete projects, not praise.\n"
        "scene tells the screen where to cut. It must be one of: "
        + ", ".join(sorted(SCENES)) + ". "
        "Choose connections when the answer compares several pieces.\n"
        f"{SCENE_RULES}\n"
        "show is a list of scene ids to light. Use an empty list if none.\n\n"
        f"RECORD\n{RECORD}"
    )

    messages = [{"role": "system", "content": system}]
    for turn in history[-8:]:
        role = "assistant" if turn.get("role") == "assistant" else "user"
        content = str(turn.get("content") or "").strip()[:800]
        if content:
            messages.append({"role": role, "content": content})
    messages.append({"role": "user", "content": message.strip()[:600]})

    body = json.dumps({
        "model": settings["model"],
        "temperature": 0.65,
        "max_tokens": 220,
        "response_format": {"type": "json_object"},
        "messages": messages,
    }).encode()
    headers = {
        "Authorization": f"Bearer {settings['key']}",
        "Content-Type": "application/json",
    }
    if "openrouter.ai" in settings["base_url"]:
        headers["HTTP-Referer"] = os.environ.get("SITE_URL", "http://localhost:3000")
        headers["X-Title"] = "Ayush Agrawal - Portfolio"
    request = urllib.request.Request(
        f"{settings['base_url']}/chat/completions",
        data=body,
        headers=headers,
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=40) as response:
            payload = json.loads(response.read().decode())
    except urllib.error.HTTPError as error:
        detail = error.read().decode(errors="replace")[:300]
        if error.code == 401:
            raise RuntimeError(
                "The model key was rejected by the configured provider. "
                "Replace LLM_API_KEY and restart the voice agent."
            ) from error
        if error.code == 429:
            raise RuntimeError(
                "The model provider is rate-limiting this voice. Try again shortly."
            ) from error
        raise RuntimeError(f"The model refused the question ({error.code}). {detail}") from error
    except urllib.error.URLError as error:
        raise RuntimeError(f"The model could not be reached. {error.reason}") from error

    raw = payload["choices"][0]["message"]["content"]
    say, scene, show, speaker = _parse(raw, preferred, message)
    if not say:
        raise RuntimeError("The model returned an empty answer.")
    return say, scene, show, speaker


def _parse(raw, preferred, message=""):
    allowed = SCENES - {"connections"}
    scenes = SCENES
    fallback = preferred if preferred in AVATARS else "ayush"
    match = re.search(r"\{.*\}", raw, re.S)
    if not match:
        return re.sub(r"\s+", " ", raw).strip(), "connections", [], fallback
    try:
        data = json.loads(match.group(0))
    except json.JSONDecodeError:
        return re.sub(r"\s+", " ", raw).strip(), "connections", [], fallback
    say = re.sub(r"\s+", " ", str(data.get("say") or "")).strip()
    requested = data.get("show")
    show = [item for item in requested if item in allowed] if isinstance(requested, list) else []
    scene = str(data.get("scene") or "").strip().lower()
    if scene not in scenes:
        scene = show[0] if len(show) == 1 else "connections"
    speaker = str(data.get("voice") or "").strip().lower()
    if preferred in AVATARS:
        speaker = preferred
    elif speaker not in AVATARS:
        speaker = fallback
    scene, show = resolve_scene(message, scene if scene in scenes else "connections")
    return say, scene, show, speaker


SCENES = {
    "hunch", "mandate", "lab", "syzygy", "schemarisk", "schemaflow", "promptguard",
    "quickdrop", "studious", "citronics", "camera", "drone", "lazur",
    "aura", "pyshop", "android", "agents", "site",
    "connections",
}

_PROJECT_NAMES = (
    ("schemaflow", ("schemaflow", "schema flow", "newbase", "new base")),
    ("schemarisk", ("schemarisk", "schema risk")),
    ("promptguard", ("promptguard", "prompt guard")),
    ("studious", ("studiousai", "studious ai", "studiosai", "studios ai", "studious", "studios")),
    ("quickdrop", ("quickdrop", "quick drop")),
    ("citronics", ("citronics",)),
    ("syzygy", ("syzygy", "graph hacks", "graphhacks")),
    ("camera", ("facetrace", "face trace")),
    ("drone", ("drone ide", "drone")),
    ("lazur", ("lazur",)),
    ("hunch", ("hunch", "atlas")),
    ("mandate", ("mandate", "payment agents", "payment agent")),
    ("lab", ("express solutions", "sap")),
    ("aura", ("aura",)),
    ("pyshop", ("pyshop", "py shop")),
    ("android", ("android",)),
    ("agents", ("hackwave", "product council", "multiagent", "ai agents")),
    ("site", ("final site",)),
)

SCENE_RULES = (
    "If the visitor names a project, scene must be that id. "
    "StudiousAI, Studious AI, StudiosAI, and Studios AI are studious, never hunch. "
    "SchemaFlow and NewBase are schemaflow. SchemaRisk is schemarisk. "
    "FaceTrace is camera. SAP and Express Solutions are lab. "
    "Quickdrop is quickdrop. Syzygy and Graph Hacks are syzygy. "
    "PromptGuard is promptguard. Citronics is citronics. Lazur is lazur. "
    "Drone is drone. Aura is aura. PyShop is pyshop. Android is android. "
    "Hackwave and Product Council are agents. Final site is site. Hunch and Atlas are hunch. Mandate and Payment agents are mandate."
)


def named_scenes(text):
    folded = " " + re.sub(r"[^a-z0-9]+", " ", str(text or "").lower()).strip() + " "
    hits = []
    for scene, names in _PROJECT_NAMES:
        found = [folded.find(f" {name} ") for name in names]
        found = [index for index in found if index >= 0]
        if found:
            hits.append((min(found), scene))
    hits.sort()
    seen = []
    for _, scene in hits:
        if scene not in seen:
            seen.append(scene)
    return seen


def resolve_scene(message, scene):
    named = named_scenes(message)
    if len(named) == 1:
        return named[0], [named[0]]
    if len(named) > 1:
        return "connections", named
    if scene not in SCENES:
        scene = "connections"
    return scene, shows_for(scene)


def _clean_speech(text):
    text = re.sub(r"\s+", " ", str(text or "")).strip(" |")
    previous = None
    while text and text != previous:
        previous = text
        text = re.sub(r"^(ayush\s*:\s*)", "", text, flags=re.I).strip()
    if text.lower() in {"ayush", "ayush."}:
        return ""
    return text


def shows_for(scene):
    if scene == "connections":
        return ["hunch", "syzygy", "schemarisk", "promptguard"]
    if scene in SCENES:
        return [scene]
    return []


def stream_events(avatar_id, message, history, github_note=""):
    settings = config()
    if not settings["key"]:
        raise RuntimeError("LLM_API_KEY is not set. The voices need a model key before they can think.")
    preferred = avatar_id if avatar_id in AVATARS else "room"
    fallback = preferred if preferred in AVATARS else "ayush"
    if preferred == "room":
        casting = "voice must be ayush, speaking as himself, unless the visitor asked only about one rule or one shipment."
    else:
        casting = f"The voice must be {preferred}."
    system = (
        "You are the living portfolio of Ayush Agrawal, speaking to one visitor about him. "
        "Ayush is the person. The visitor is who you are talking to. "
        "Never say the word user. Call him Ayush. Call the visitor you.\n"
        "If the visitor asks who he is, why to hire him, how he works, or to explain a project, "
        "voice must be ayush. He speaks as himself: I, me, my. Never he, him, or Ayush built.\n"
        "situation, decision, and work are only for a narrow follow-up about one stuck moment, "
        "one rule, or one shipment. Even then, do not introduce him.\n"
        "Be short. Two or three sentences, under 55 words. One concrete analogy. "
        "Say the problem, how the idea showed up, and why he made it. No résumé recital.\n"
        f"{casting}\n"
        "Use the record. Do not invent a number, date, teammate, client, or motive. "
        "If it is not in the record, say so in one sentence.\n"
        "Reply with one line and nothing else:\n"
        "voice|scene|the spoken answer\n"
        "scene is one of: " + ", ".join(sorted(SCENES)) + ".\n"
        f"{SCENE_RULES}\n\n"
        f"RECORD\n{RECORD}\n\n{github_note}"
    )
    messages = [{"role": "system", "content": system}]
    for turn in history[-4:]:
        role = "assistant" if turn.get("role") == "assistant" else "user"
        content = str(turn.get("content") or "").strip()[:400]
        if content:
            messages.append({"role": role, "content": content})
    messages.append({"role": "user", "content": message.strip()[:400]})
    body = json.dumps({
        "model": settings["model"],
        "temperature": 0.3,
        "max_tokens": 220,
        "stream": True,
        "messages": messages,
    }).encode()
    headers = {
        "Authorization": f"Bearer {settings['key']}",
        "Content-Type": "application/json",
    }
    if "openrouter.ai" in settings["base_url"]:
        headers["HTTP-Referer"] = "http://localhost:3000"
        headers["X-Title"] = "Ayush Agrawal - Portfolio"
    request = urllib.request.Request(
        f"{settings['base_url']}/chat/completions",
        data=body,
        headers=headers,
        method="POST",
    )
    raw = ""
    header_sent = False
    opened = "connections"
    opened_show = shows_for("connections")
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            for line in response:
                piece = line.decode(errors="replace").strip()
                if not piece.startswith("data:"):
                    continue
                data = piece[5:].strip()
                if data == "[DONE]":
                    break
                try:
                    payload = json.loads(data)
                except json.JSONDecodeError:
                    continue
                delta = ((payload.get("choices") or [{}])[0].get("delta") or {}).get("content") or ""
                if not delta:
                    continue
                raw += delta
                if header_sent:
                    yield {"type": "text", "text": delta}
                    continue
                if raw.count("|") < 2:
                    continue
                voice, scene, speech = raw.split("|", 2)
                voice = voice.strip().lower()
                scene = scene.strip().lower()
                speech = _clean_speech(speech)
                if preferred in AVATARS:
                    voice = preferred
                elif voice not in AVATARS:
                    voice = fallback
                if scene not in SCENES:
                    scene = "connections"
                scene, show = resolve_scene(message, scene)
                opened, opened_show = scene, show
                header_sent = True
                yield {
                    "type": "stage",
                    "voice": voice,
                    "scene": scene,
                    "show": show,
                }
                if speech:
                    yield {"type": "text", "text": speech}
    except urllib.error.HTTPError as error:
        detail = error.read().decode(errors="replace")[:180]
        if error.code == 401:
            raise RuntimeError("The model key was rejected. Replace LLM_API_KEY and restart the voice agent.") from error
        raise RuntimeError(f"The model refused the question ({error.code}). {detail}") from error
    except urllib.error.URLError as error:
        raise RuntimeError(f"The model could not be reached. {error.reason}") from error

    if not header_sent:
        voice, scene, speech = fallback, "connections", re.sub(r"\s+", " ", raw).strip(" |")
        scene, show = resolve_scene(message, scene)
        opened, opened_show = scene, show
        yield {"type": "stage", "voice": voice, "scene": scene, "show": show}
        if speech:
            yield {"type": "text", "text": speech}
    else:
        speech = _clean_speech(raw.split("|", 2)[2])
        voice = preferred if preferred in AVATARS else raw.split("|", 1)[0].strip().lower()
        if voice not in AVATARS:
            voice = fallback
    speech = _clean_speech(speech)
    speech = re.sub(r"\buser\b", "visitor", speech, flags=re.I)
    if not speech:
        raise RuntimeError("The model returned an empty answer.")
    yield {"type": "speech", "voice": voice, "scene": opened, "show": opened_show, "say": speech}
