"use client"

import { useEffect, useRef, useState } from "react"

const jobs = {
  search: ["open the file he remembers", "lift the matching page", "leave the index on the machine"],
  log: ["pull the cut-off reason", "stamp who was there", "colour the failure"],
  graph: ["trace the downstream break", "block the missing proof", "let the model only explain"],
  score: ["score the migration", "mark the rewrite", "hold it for review"],
  gate: ["read the untrusted file", "choose quarantine", "write the verdict"],
  transfer: ["find the other machine", "send it across the room", "skip the cloud"],
  voice: ["hear the question", "keep the answer back"],
  ticket: ["confirm the payment", "print the ticket"],
  face: ["match the face", "write the audit"],
  flight: ["build the frame", "hold it in the wind"],
  buddy: ["shape the product", "stay with what is public"],
  shelf: ["shelve the tool"],
  shop: ["leave the page honest"],
  phone: ["open the java work"],
  council: ["name the win", "skip the missing design"],
  page: ["mark the earlier site"],
}

const cast = [
  { id: "situation", name: "Situation", color: "#e23d32" },
  { id: "decision", name: "Decision", color: "#2f6bff" },
  { id: "work", name: "Work", color: "#e6b325" },
  { id: "ayush", name: "Ayush", color: "#f6f1e7" },
]

export default function Play({ reel, phase, voice, line, onOpen, onWatch }) {
  const canvasRef = useRef(null)
  const [tick, setTick] = useState(0)
  const [viewport, setViewport] = useState(null)
  const [stride, setStride] = useState(0)
  const [typed, setTyped] = useState("")
  const [marks, setMarks] = useState([])
  const marksRef = useRef([])
  const held = useRef(0)
  const openRef = useRef(onOpen)
  const watchRef = useRef(onWatch)
  const speaking = phase === "thinking" || phase === "speaking" || phase === "listening"
  const editor = speaking
    ? cast.find((agent) => agent.id === voice) || cast[3]
    : cast[tick % cast.length]
  const lines = jobs[reel.kind] || jobs.page
  const script = speaking && line ? line : lines[tick % lines.length]

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return undefined
    const timer = window.setInterval(() => setStride((value) => value + 1), 1500)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const read = () => setViewport({ width: window.innerWidth, height: window.innerHeight })
    read()
    window.addEventListener("resize", read)
    return () => window.removeEventListener("resize", read)
  }, [])

  useEffect(() => {
    if (speaking) return undefined
    const timer = window.setInterval(() => setTick((value) => value + 1), 2600)
    return () => window.clearInterval(timer)
  }, [speaking, reel.id])

  useEffect(() => {
    setTyped("")
    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setTyped(script.slice(0, index))
      if (index >= script.length) window.clearInterval(timer)
    }, speaking ? 16 : 26)
    return () => window.clearInterval(timer)
  }, [script, speaking, reel.id])

  useEffect(() => {
    const hold = () => { held.current = Date.now() }
    const read = () => {
      const next = []
      document.querySelectorAll("[data-perch]").forEach((node) => {
        const box = node.getBoundingClientRect()
        next.push({
          id: node.dataset.perch,
          kind: "perch",
          x: box.left,
          y: box.top,
          visible: box.top > 72 && box.bottom < window.innerHeight - 16 && box.left > -8 && box.right < window.innerWidth + 8,
        })
      })
      document.querySelectorAll("[data-reel]").forEach((node) => {
        const box = node.getBoundingClientRect()
        next.push({
          id: node.dataset.reel,
          kind: "reel",
          x: box.left + box.width * 0.35,
          y: box.bottom - 20,
          visible: box.bottom > 70 && box.top < window.innerHeight - 24,
        })
      })
      setMarks(next)
    }
    read()
    const timer = window.setInterval(read, 350)
    window.addEventListener("resize", read)
    window.addEventListener("scroll", read, true)
    window.addEventListener("pointerdown", hold)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener("resize", read)
      window.removeEventListener("scroll", read, true)
      window.removeEventListener("pointerdown", hold)
    }
  }, [reel.id])

  useEffect(() => { marksRef.current = marks }, [marks])
  useEffect(() => { openRef.current = onOpen; watchRef.current = onWatch })

  useEffect(() => {
    if (speaking) {
      watchRef.current?.(reel.id)
      return undefined
    }
    const current = marksRef.current
    const cards = current.filter((mark) => mark.kind === "reel" && mark.visible)
    const pool = cards.length ? cards : current.filter((mark) => mark.kind === "reel")
    if (!pool.length) return undefined
    const card = pool[tick % pool.length]
    watchRef.current?.(card.id)
    return undefined
  }, [tick, speaking, reel.id])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const context = canvas.getContext("2d")
    const ramp = " .-+*#"
    let frame = 0
    let raf = 0

    function draw() {
      const width = window.innerWidth
      const height = window.innerHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      if (canvas.width !== Math.floor(width * ratio) || canvas.height !== Math.floor(height * ratio)) {
        canvas.width = Math.floor(width * ratio)
        canvas.height = Math.floor(height * ratio)
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      context.clearRect(0, 0, width, height)
      const columns = Math.max(36, Math.round(width / 22))
      const rows = Math.max(20, Math.round(height / 26))
      const cellX = width / columns
      const cellY = height / rows
      context.font = `${Math.max(11, cellY * 0.62)}px ui-monospace, SFMono-Regular, Consolas, monospace`
      context.fillStyle = reel.tint
      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < columns; x += 1) {
          const wave = Math.sin(x * 0.45 + frame * 0.08) * Math.cos(y * 0.38 - frame * 0.05)
          const scanRow = (frame * 0.015) % rows
          const band = (y - scanRow) / 2.2
          const scan = Math.exp(-band * band)
          const amount = Math.min(1, Math.max(0, (wave + 1) / 2))
          if (amount < 0.28 && scan < 0.2) continue
          context.globalAlpha = 0.05 + amount * 0.16 + scan * 0.12
          context.fillText(ramp[Math.min(ramp.length - 1, Math.floor(amount * ramp.length))], x * cellX, (y + 0.85) * cellY)
        }
      }
      frame += reduce ? 0 : 1
      if (!reduce) raf = window.requestAnimationFrame(draw)
    }

    draw()
    return () => window.cancelAnimationFrame(raf)
  }, [reel.tint, reel.id])

  function place(agent) {
    const index = cast.findIndex((item) => item.id === agent.id)
    if (!viewport) return { left: 8, top: 140 + index * 52 }
    const leftLane = index % 2 === 0
    const x = leftLane ? 10 : viewport.width - 108
    const down = [0.2, 0.38, 0.56, 0.74]
    const up = [0.74, 0.56, 0.38, 0.2]
    const stops = leftLane ? down : up
    const y = stops[(stride + index) % stops.length]
    return {
      left: x,
      top: Math.min(viewport.height - 56, Math.max(88, Math.round(viewport.height * y))),
    }
  }

  return (
    <>
      <canvas ref={canvasRef} className="field" aria-hidden />
      <div className="rovers" aria-hidden>
        <i /><i /><i /><i />
      </div>
      <div className="cast">
        {cast.map((agent, index) => {
          const spot = place(agent)
          const left = speaking ? spot.left + index * 28 : spot.left
          const active = agent.id === editor.id || (speaking && agent.id === "ayush")
          return (
            <div
              key={agent.id}
              className={`agent ${active ? "is-editing" : ""}`}
              style={{ left, top: spot.top, "--ink": agent.color, animationDelay: `${index * -0.7}s` }}
            >
              <svg viewBox="0 0 12 14" aria-hidden>
                <polygon points="1,1 1,13 11,7" />
              </svg>
              <b>{agent.name}</b>
            </div>
          )
        })}
      </div>
    </>
  )
}

