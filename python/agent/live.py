import json
import threading
import time
import urllib.request

_cache = {"at": 0.0, "text": ""}


def github_note(block=True):
    if _cache["text"] and time.time() - _cache["at"] < 600:
        return _cache["text"]
    if not block:
        return _cache["text"]
    request = urllib.request.Request(
        "https://api.github.com/users/Ayuussshhh/repos?per_page=100&sort=pushed",
        headers={"User-Agent": "ayush-portfolio", "Accept": "application/vnd.github+json"},
    )
    try:
        with urllib.request.urlopen(request, timeout=4) as response:
            repos = json.loads(response.read().decode())
    except Exception:
        return _cache["text"]
    lines = []
    for repo in repos:
        if not isinstance(repo, dict):
            continue
        if repo.get("name") in {
            "twenty-working",
            "supabase-working",
            "coolify-working",
            "cal.com-working",
            "paperclip-working",
        }:
            continue
        description = " ".join(str(repo.get("description") or "").split())
        pushed = str(repo.get("pushed_at") or "")[:10]
        kind = "fork" if repo.get("fork") else "own"
        lines.append(f"{kind} | {repo.get('name')} | {pushed} | {description} | {repo.get('html_url')}")
    text = (
        "LIVE GITHUB. Every public repository on https://github.com/Ayuussshhh, "
        "most recently updated first. fork means a working copy of someone else's system. "
        "The record wins for biography, teammates, and motives.\n"
        + "\n".join(lines)
    )
    _cache["at"] = time.time()
    _cache["text"] = text
    return text


def warm():
    threading.Thread(target=github_note, daemon=True).start()
