import { spawn } from "node:child_process"
import path from "node:path"
import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"
export const maxDuration = 60

let child = null
let boot = null

function agentUrl() {
  return (process.env.AGENT_URL || "http://127.0.0.1:8787").replace(/\/$/, "")
}

function isRemote() {
  return Boolean(process.env.AGENT_URL)
}

async function reachable() {
  try {
    const res = await fetch(`${agentUrl()}/health`, {
      signal: AbortSignal.timeout(isRemote() ? 8000 : 700),
    })
    return res.ok
  } catch {
    return false
  }
}

function startAgent() {
  if (child && child.exitCode === null && !child.killed) return
  child = spawn(process.env.PYTHON || "python", ["-m", "agent"], {
    cwd: path.join(process.cwd(), "python"),
    env: process.env,
    stdio: "inherit",
    windowsHide: true,
  })
  child.on("exit", () => {
    child = null
  })
}

async function ensureAgent() {
  if (await reachable()) return true
  if (isRemote()) {
    for (let attempt = 0; attempt < 3; attempt += 1) {
      await new Promise((resolve) => setTimeout(resolve, 500))
      if (await reachable()) return true
    }
    return false
  }
  if (!boot) {
    boot = (async () => {
      startAgent()
      for (let attempt = 0; attempt < 25; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 300))
        if (await reachable()) return true
      }
      return false
    })().finally(() => {
      boot = null
    })
  }
  return boot
}

export async function GET() {
  const up = await ensureAgent()
  if (!up) {
    return NextResponse.json(
      { ok: false, llm: false, voice: null, error: "The voice agent did not start." },
      { status: 503 }
    )
  }
  try {
    const res = await fetch(`${agentUrl()}/health`, {
      signal: AbortSignal.timeout(isRemote() ? 15000 : 1500),
      cache: "no-store",
    })
    const data = await res.json()
    return NextResponse.json(data, { status: res.status })
  } catch {
    return NextResponse.json(
      { ok: false, llm: false, voice: null, error: "The voice agent stopped answering." },
      { status: 502 }
    )
  }
}

export async function POST(request) {
  let body
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Send a question." }, { status: 400 })
  }

  const up = await ensureAgent()
  if (!up) {
    return NextResponse.json(
      {
        error: isRemote()
          ? "The voice agent did not start."
          : "The voice agent did not start. Install its dependencies with pip install -r python/requirements.txt, then run npm run dev again.",
      },
      { status: 503 }
    )
  }

  try {
    const res = await fetch(`${agentUrl()}/talk/stream`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        avatar: typeof body?.avatar === "string" ? body.avatar : "room",
        message: typeof body?.message === "string" ? body.message.slice(0, 600) : "",
        history: Array.isArray(body?.history) ? body.history.slice(-4) : [],
      }),
      signal: AbortSignal.timeout(50000),
    })
    if (!res.ok || !res.body) {
      const data = await res.json().catch(() => ({ error: "The voice agent stopped answering." }))
      return NextResponse.json(data, { status: res.status || 502 })
    }
    return new Response(res.body, {
      status: 200,
      headers: {
        "Content-Type": "application/x-ndjson",
        "Cache-Control": "no-store",
      },
    })
  } catch {
    return NextResponse.json({ error: "The voice agent stopped answering." }, { status: 502 })
  }
}
