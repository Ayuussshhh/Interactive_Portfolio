"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react"
import { avatars } from "@/content/avatars"
import { namedScenes } from "@/content/reels"

const AskContext = createContext(null)

export function useAsk() {
  const value = useContext(AskContext)
  if (!value) throw new Error("Ask is only available inside the page")
  return value
}

export function AskProvider({ children }) {
  const [avatar, setAvatar] = useState("ayush")
  const [pinned, setPinned] = useState(null)
  const [lines, setLines] = useState([])
  const [draft, setDraft] = useState("")
  const [busy, setBusy] = useState(false)
  const [listening, setListening] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [live, setLive] = useState(false)
  const [heard, setHeard] = useState("")
  const [hint, setHint] = useState("")
  const [scene, setScene] = useState(null)
  const [status, setStatus] = useState({
    state: "idle",
    llm: false,
    voice: null,
    model: null,
  })
  const [audioUrl, setAudioUrl] = useState(null)
  const recRef = useRef(null)
  const audioRef = useRef(null)
  const busyRef = useRef(false)
  const liveRef = useRef(false)
  const avatarRef = useRef(avatar)
  const pinnedRef = useRef(pinned)
  const linesRef = useRef(lines)
  const directorRef = useRef(null)
  const resumeTimer = useRef(null)
  const beginListenRef = useRef(() => {})
  const probed = useRef(false)

  const probe = useCallback(() => {
    if (probed.current) return
    probed.current = true
    fetch("/api/ask")
      .then(async (res) => ({ ok: res.ok, data: await res.json() }))
      .then(({ ok, data }) => {
        setStatus({
          state: ok && data.llm && data.voice ? "configured" : "limited",
          llm: Boolean(data.llm),
          voice: data.voice || null,
          model: data.llm_model || null,
        })
      })
      .catch(() => {
        setStatus((current) => ({ ...current, state: "offline" }))
      })
  }, [])

  useEffect(() => { avatarRef.current = avatar }, [avatar])
  useEffect(() => { pinnedRef.current = pinned }, [pinned])
  useEffect(() => { linesRef.current = lines }, [lines])
  useEffect(() => { liveRef.current = live }, [live])

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    setSpeaking(false)
  }, [])

  const armEar = useCallback(() => {
    window.clearTimeout(resumeTimer.current)
    if (!liveRef.current || busyRef.current) return
    resumeTimer.current = window.setTimeout(() => beginListenRef.current(), 450)
  }, [])

  const play = useCallback((nextAudio) => {
    stop()
    if (!nextAudio) {
      armEar()
      return
    }
    const audio = new Audio(nextAudio)
    audioRef.current = audio
    setSpeaking(true)
    audio.onended = () => {
      setSpeaking(false)
      armEar()
    }
    audio.play().catch(() => {
      setSpeaking(false)
      setHint("The answer is ready. Tap replay if the browser blocked the sound.")
      armEar()
    })
  }, [armEar, stop])

  const submit = useCallback(async (text, avatarId) => {
    const message = (text ?? "").trim()
    const requested = avatarId && avatarId !== "room" ? avatarId : pinnedRef.current || "room"
    if (!message || busyRef.current) return
    probe()
    window.clearTimeout(resumeTimer.current)
    recRef.current?.stop()
    stop()
    setListening(false)
    busyRef.current = true
    setHeard(message)
    setDraft("")
    setHint("")
    if (requested !== "room") setAvatar(requested)
    const history = linesRef.current.slice(-4).map((line) => ({
      role: line.role === "you" ? "user" : "assistant",
      content: line.role === "you" ? line.text : `${line.voice}: ${line.text}`,
    }))
    setLines((prev) => [...prev, { role: "you", text: message }])
    setBusy(true)
    let spoken = ""
    let speaker = requested
    let audioStarted = false
    const release = () => {
      busyRef.current = false
      setBusy(false)
      setSpeaking(false)
      armEar()
    }
    const player = openPlayer(release)
    audioRef.current = player.audio
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avatar: requested, message, history }),
      })
      const type = res.headers.get("content-type") || ""
      if (!res.ok || !type.includes("ndjson")) {
        const data = await res.json().catch(() => ({}))
        setLines((prev) => prev.slice(0, -1))
        setHint(data.error || "The voice did not answer.")
        setStatus((current) => ({ ...current, state: "limited" }))
        release()
        return
      }
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let carry = ""
      while (true) {
        const { value, done } = await reader.read()
        if (done) break
        carry += decoder.decode(value, { stream: true })
        const parts = carry.split("\n")
        carry = parts.pop() || ""
        for (const part of parts) {
          if (!part.trim()) continue
          const event = JSON.parse(part)
          if (event.type === "error") {
            setLines((prev) => prev.slice(0, -1))
            setHint(event.error || "The voice did not answer.")
            release()
            return
          }
          if (event.type === "stage") {
            speaker = event.voice || speaker
            setAvatar(speaker)
            const named = namedScenes(message)
            const nextScene = {
              line: "",
              id: named.length === 1 ? named[0] : named.length > 1 ? "connections" : event.scene,
              show: named.length ? named : event.show || [],
              avatar: speaker,
              question: message,
            }
            setScene(nextScene)
            directorRef.current?.(nextScene)
          }
          if (event.type === "text") {
            spoken += event.text
            const line = spoken.replace(/\s+/g, " ").trim()
            setScene((prev) => prev ? { ...prev, line } : prev)
          }
          if (event.type === "audio" && event.b64) {
            player.push(decode64(event.b64))
            if (!audioStarted) {
              audioStarted = true
              setSpeaking(true)
              player.audio.play().catch(() => setHint("The answer is ready. Tap replay if the browser blocked the sound."))
            }
          }
          if (event.type === "done") {
            spoken = event.say || spoken
            speaker = event.voice || speaker
            const line = spoken.replace(/\s+/g, " ").trim()
            setLines((prev) => [...prev, { role: "voice", voice: speaker, text: line }])
            setScene((prev) => prev ? { ...prev, line, avatar: speaker } : prev)
            if (event.voice_error) setHint(event.voice_error)
            setStatus((current) => ({ ...current, state: event.voice_error ? "limited" : "ready" }))
            const url = player.finish()
            if (url) setAudioUrl(url)
            if (player.audio.paused) player.audio.play().catch(() => release())
          }
        }
      }
      if (!audioStarted) release()
    } catch {
      setLines((prev) => prev.slice(0, -1))
      setHint("The voice agent could not be reached.")
      setStatus((current) => ({ ...current, state: "offline" }))
      release()
    }
  }, [armEar, probe, stop])

  const beginListen = useCallback(() => {
    const Rec = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition)
    if (!Rec) {
      setHint("This browser cannot hear you. Use Write, and the page will still move.")
      setLive(false)
      liveRef.current = false
      return
    }
    stop()
    recRef.current?.stop()
    const rec = new Rec()
    rec.lang = "en-IN"
    rec.continuous = true
    rec.interimResults = true
    let sent = false
    rec.onresult = (event) => {
      let finalText = ""
      let interim = ""
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const chunk = event.results[index][0].transcript
        if (event.results[index].isFinal) finalText += chunk
        else interim += chunk
      }
      const visible = (finalText || interim).trim()
      if (visible) setHeard(visible)
      if (finalText.trim() && !sent) {
        sent = true
        rec.stop()
        submit(finalText.trim(), pinnedRef.current || "room")
      }
    }
    rec.onerror = (event) => {
      if (event.error === "not-allowed") {
        setLive(false)
        liveRef.current = false
        setListening(false)
        setHint("The microphone is blocked. Allow it, or type the question.")
      } else if (event.error !== "aborted" && event.error !== "no-speech") {
        setHint("I lost the microphone for a moment. Press Speak to continue.")
      }
    }
    rec.onend = () => {
      setListening(false)
      if (liveRef.current && !busyRef.current && !sent) {
        window.clearTimeout(resumeTimer.current)
        resumeTimer.current = window.setTimeout(() => beginListenRef.current(), 300)
      }
    }
    recRef.current = rec
    setListening(true)
    setHint("")
    try {
      rec.start()
    } catch {
      setListening(false)
    }
  }, [stop, submit])

  useEffect(() => {
    beginListenRef.current = beginListen
  }, [beginListen])

  const endConversation = useCallback(() => {
    window.clearTimeout(resumeTimer.current)
    liveRef.current = false
    setLive(false)
    recRef.current?.stop()
    setListening(false)
    stop()
  }, [stop])

  const startConversation = useCallback(() => {
    probe()
    liveRef.current = true
    setLive(true)
    setHint("")
    setHeard("")
    beginListen()
  }, [beginListen, probe])

  const haltListen = useCallback(() => {
    endConversation()
  }, [endConversation])

  const listen = useCallback(() => {
    if (liveRef.current) endConversation()
    else startConversation()
  }, [endConversation, startConversation])

  const replay = useCallback(() => {
    if (audioUrl) play(audioUrl)
  }, [audioUrl, play])

  const registerDirector = useCallback((director) => {
    directorRef.current = director
    return () => {
      if (directorRef.current === director) directorRef.current = null
    }
  }, [])

  useEffect(() => () => {
    window.clearTimeout(resumeTimer.current)
    recRef.current?.abort()
    audioRef.current?.pause()
  }, [])

  const phase = busy ? "thinking" : speaking ? "speaking" : listening ? "listening" : "idle"

  const value = useMemo(() => ({
    avatar, setAvatar, pinned, setPinned, draft, setDraft, busy, listening, speaking, live,
    heard, phase, hint, scene, status, audioUrl, submit, listen, haltListen, stop, replay,
    startConversation, endConversation, registerDirector,
  }), [
    avatar, pinned, draft, busy, listening, speaking, live, heard, phase, hint, scene, status,
    audioUrl, submit, listen, haltListen, stop, replay, startConversation, endConversation, registerDirector,
  ])

  return (
    <AskContext.Provider value={value}>
      {children}
    </AskContext.Provider>
  )
}

function decode64(value) {
  const binary = atob(value)
  const bytes = new Uint8Array(binary.length)
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
  return bytes
}

function openPlayer(onEnded) {
  const chunks = []
  const audio = new Audio()
  let media = null
  let source = null
  const queue = []
  let failed = typeof MediaSource === "undefined"
  let closed = false
  audio.onended = onEnded
  if (!failed) {
    try {
      media = new MediaSource()
      audio.src = URL.createObjectURL(media)
      media.addEventListener("sourceopen", () => {
        try {
          source = media.addSourceBuffer("audio/mpeg")
          source.mode = "sequence"
          source.addEventListener("updateend", pump)
          pump()
        } catch {
          failed = true
        }
      })
    } catch {
      failed = true
    }
  }

  function pump() {
    if (failed || !source || source.updating) return
    if (queue.length) {
      try {
        source.appendBuffer(queue.shift())
      } catch {
        failed = true
      }
      return
    }
    if (closed && media?.readyState === "open") {
      try { media.endOfStream() } catch { /* already closed */ }
    }
  }

  return {
    audio,
    push(bytes) {
      chunks.push(bytes)
      if (failed) return
      queue.push(bytes)
      pump()
    },
    finish() {
      closed = true
      const url = URL.createObjectURL(new Blob(chunks, { type: "audio/mpeg" }))
      if (failed || !source) {
        audio.src = url
        audio.onended = onEnded
        audio.play().catch(() => {})
      } else {
        pump()
      }
      return url
    },
  }
}
