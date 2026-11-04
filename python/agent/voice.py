import base64
import json
import os
import urllib.error
import urllib.request

from agent.avatars import AVATARS


def provider():
    forced = os.environ.get("VOICE_PROVIDER", "").strip().lower()
    if forced in {"elevenlabs", "eleven", "11labs"}:
        return "elevenlabs"
    if forced in {"sarvam", "sarvamai"}:
        return "sarvam"
    if os.environ.get("ELEVENLABS_API_KEY", "").strip():
        return "elevenlabs"
    if os.environ.get("SARVAM_API_KEY", "").strip():
        return "sarvam"
    return None


def speak(avatar_id, text):
    chosen = provider()
    if not chosen:
        return None, None, "Set ELEVENLABS_API_KEY or SARVAM_API_KEY. The words are ready. The voice is not."
    try:
        if chosen == "sarvam":
            audio, mime = _sarvam(avatar_id, text)
        else:
            audio, mime = _eleven(avatar_id, text)
    except RuntimeError as error:
        return None, chosen, str(error)
    encoded = base64.b64encode(audio).decode()
    return f"data:{mime};base64,{encoded}", chosen, None


def _eleven(avatar_id, text):
    audio = b"".join(_eleven_chunks(avatar_id, text))
    return audio, "audio/mpeg"


def _eleven_chunks(avatar_id, text):
    key = os.environ.get("ELEVENLABS_API_KEY", "").strip()
    if not key:
        raise RuntimeError("ELEVENLABS_API_KEY is not set.")
    override = os.environ.get(f"ELEVENLABS_VOICE_{avatar_id.upper()}", "").strip()
    voice_id = override or AVATARS[avatar_id]["voice_eleven"]
    payload = json.dumps({
        "text": text[:500],
        "model_id": "eleven_turbo_v2_5",
        "voice_settings": _voice_settings(avatar_id),
    }).encode()
    request = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}/stream?optimize_streaming_latency=4&output_format=mp3_22050_32",
        data=payload,
        headers={
            "xi-api-key": key,
            "Content-Type": "application/json",
            "Accept": "audio/mpeg",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            while True:
                chunk = response.read(2048)
                if not chunk:
                    break
                yield chunk
    except urllib.error.HTTPError as error:
        detail = error.read().decode(errors="replace")[:220]
        if error.code in {400, 402, 422}:
            yield from _eleven_turbo(voice_id, key, text)
            return
        raise RuntimeError(f"ElevenLabs could not speak ({error.code}). {detail}") from error
    except urllib.error.URLError as error:
        raise RuntimeError(f"ElevenLabs could not be reached. {error.reason}") from error


def _voice_settings(avatar_id):
    if avatar_id == "ayush":
        return {"stability": 0.28, "similarity_boost": 0.82, "style": 0.62, "use_speaker_boost": True}
    return {"stability": 0.34, "similarity_boost": 0.78, "style": 0.45, "use_speaker_boost": True}


def _eleven_turbo(voice_id, key, text):
    request = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}/stream?optimize_streaming_latency=3",
        data=json.dumps({
            "text": text[:500],
            "model_id": "eleven_turbo_v2_5",
            "voice_settings": {"stability": 0.3, "similarity_boost": 0.8, "style": 0.5, "use_speaker_boost": True},
        }).encode(),
        headers={"xi-api-key": key, "Content-Type": "application/json", "Accept": "audio/mpeg"},
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=20) as response:
        while True:
            chunk = response.read(2048)
            if not chunk:
                break
            yield chunk


def _sarvam(avatar_id, text):
    key = os.environ.get("SARVAM_API_KEY", "").strip()
    if not key:
        raise RuntimeError("SARVAM_API_KEY is not set.")
    override = os.environ.get(f"SARVAM_SPEAKER_{avatar_id.upper()}", "").strip()
    speaker = override or AVATARS[avatar_id]["voice_sarvam"]
    request = urllib.request.Request(
        "https://api.sarvam.ai/text-to-speech",
        data=json.dumps({
            "text": text[:2400],
            "language_code": "en-IN",
            "model": "bulbul:v3",
            "speaker": speaker,
            "pace": 1,
        }).encode(),
        headers={
            "api-subscription-key": key,
            "Content-Type": "application/json",
        },
        method="POST",
    )
    payload = json.loads(_read(request, "Sarvam").decode())
    raw = None
    audios = payload.get("audios")
    if isinstance(audios, list) and audios:
        raw = audios[0]
    elif isinstance(payload.get("audio"), str):
        raw = payload["audio"]
    if not raw:
        raise RuntimeError("Sarvam returned no audio.")
    audio = base64.b64decode(raw)
    mime = "audio/wav" if audio[:4] == b"RIFF" else "audio/mpeg"
    return audio, mime


def _read(request, name):
    try:
        with urllib.request.urlopen(request, timeout=40) as response:
            return response.read()
    except urllib.error.HTTPError as error:
        detail = error.read().decode(errors="replace")[:300]
        raise RuntimeError(f"{name} could not speak ({error.code}). {detail}") from error
    except urllib.error.URLError as error:
        raise RuntimeError(f"{name} could not be reached. {error.reason}") from error
