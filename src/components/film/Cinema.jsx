"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { now, prompts, reelById, reels } from "@/content/reels"
import { useAsk } from "./Ask"
import Play from "./Play"
import { Illustration } from "./Figures"

export default function Cinema() {
  const ask = useAsk()
  const [id, setId] = useState(null)
  const [writing, setWriting] = useState(false)
  const [watched, setWatched] = useState(null)
  const { registerDirector } = ask
  const reel = reelById(id)
  const index = reel ? reels.findIndex((item) => item.id === reel.id) : -1
  const caption = reel && ask.scene?.line && (ask.scene.id === reel.id || ask.scene.id === "connections")
    ? ask.scene.line
    : ""
  const field = reel || { id: "home", tint: "#d7ff4a", kind: "page", line: "" }

  useEffect(() => {
    const fromHash = () => {
      const next = window.location.hash.replace("#", "").split("/")[0]
      setId(reelById(next) ? next : null)
    }
    fromHash()
    window.addEventListener("hashchange", fromHash)
    return () => window.removeEventListener("hashchange", fromHash)
  }, [])

  useEffect(() => registerDirector((next) => {
    const target = next?.id === "connections" ? next.show?.[0] : next?.id
    if (reelById(target)) {
      setId(target)
      const hash = `#${target}`
      if (window.location.hash !== hash) history.pushState(null, "", hash)
    }
  }), [registerDirector])

  function cut(nextId) {
    setId(nextId)
    setWatched(nextId)
    const hash = `#${nextId}`
    if (window.location.hash !== hash) history.pushState(null, "", hash)
  }

  useEffect(() => {
    if (index < 0) return undefined
    const onKey = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      const tag = event.target?.tagName
      if (tag === "INPUT" || tag === "TEXTAREA" || event.target?.isContentEditable) return
      if (event.key === "ArrowRight") cut(reels[(index + 1) % reels.length].id)
      if (event.key === "ArrowLeft") cut(reels[(index - 1 + reels.length) % reels.length].id)
      if (event.key === "Escape") home()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  })

  function home() {
    setId(null)
    setWatched(null)
    if (window.location.hash) history.pushState(null, "", window.location.pathname + window.location.search)
  }

  function askPrompt(item) {
    ask.submit(item.text, item.avatar)
  }

  const label = ask.live && ask.phase === "listening"
    ? "Listening"
    : ask.phase === "thinking"
      ? "Reading"
      : ask.live
        ? "End"
        : ask.speaking
          ? "Stop"
          : "Speak"

  return (
    <div className="cinema" data-group={reel?.group || "home"} style={{ "--tint": field.tint }}>
      <Play
        reel={field}
        phase={ask.phase}
        voice={ask.avatar}
        onOpen={cut}
        onWatch={setWatched}
      />
      <div className="cinema-grain" aria-hidden />
      <header className="cinema-bar" data-station="name">
        <Link href="/" onClick={(event) => { event.preventDefault(); home() }}>
          <span>AA</span>
          <strong>Ayush Agrawal</strong>
          <small>Software engineer · Indore</small>
        </Link>
        <p>{reel ? <>Now playing <b>{reel.number}</b> / {String(reels.length).padStart(2, "0")}</> : "Introduction"}</p>
        <nav>
          <a href="https://github.com/Ayuussshhh" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/ayush-agrawal-869940290" target="_blank" rel="noreferrer">LinkedIn</a>
          <Link href="/" prefetch={false}>Main site</Link>
          <a href="#index">Index</a>
        </nav>
      </header>

      <main className="screen">
        <div className="perches" aria-hidden>
          <i data-perch="a" />
          <i data-perch="b" />
          <i data-perch="c" />
          <i data-perch="d" />
        </div>
        {reel ? (
        <article className="feature" key={reel.id} style={{ "--tint": reel.tint }}>
          <div className="aperture" data-station="stage">
            <Illustration id={reel.id} />
            <div className="lower-third">
              <p className="reel-kicker">{reel.role} · {reel.year}{reel.formerly ? ` · formerly ${reel.formerly}` : ""}</p>
              <h1>{reel.title}</h1>
              {caption ? (
                <p className="reel-line subtitle" aria-live="polite">
                  {caption}
                  {(ask.phase === "thinking" || ask.phase === "speaking") && <i />}
                </p>
              ) : (
                <p className="reel-line">{reel.line}</p>
              )}
            </div>
          </div>
          <div className="feature-copy" data-station="copy">
            {reel.status && <p className="status-pill">{reel.status}</p>}
            {!caption && <p>{reel.body}</p>}
            {!caption && reel.points?.length > 0 && (
              <ul className="points">
                {reel.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            )}
            <p className="stack">{reel.stack}</p>
            <div className="feature-actions">
              {reel.site && <a href={reel.site} target="_blank" rel="noreferrer">Live site ↗</a>}
              {reel.href && (
                <a href={reel.href} target="_blank" rel="noreferrer">
                  {reel.href.includes("github.com") ? "Source ↗" : "Visit ↗"}
                </a>
              )}
              <button type="button" onClick={() => ask.submit(`Why did you build ${reel.title}, and what was the problem?`, "ayush")} disabled={ask.busy}>
                {ask.busy ? "Reading…" : "Hear this one"}
              </button>
            </div>
            <nav className="reel-step" aria-label="Move between projects">
              <button type="button" onClick={() => cut(reels[(index - 1 + reels.length) % reels.length].id)}>
                ← {reels[(index - 1 + reels.length) % reels.length].title}
              </button>
              <button type="button" onClick={() => cut(reels[(index + 1) % reels.length].id)}>
                {reels[(index + 1) % reels.length].title} →
              </button>
            </nav>
          </div>
        </article>
        ) : (
          <Intro
            ask={ask}
            label={label}
            writing={writing}
            setWriting={setWriting}
            onStart={() => cut("hunch")}
            onOpen={cut}
            onPrompt={askPrompt}
          />
        )}
      </main>

      <section className="library" id="work" aria-label="Every public project" data-station="strip">
        <FolderBox
          label="Pull a folder"
          items={reels}
          openId={reel?.id || ""}
          watched={watched}
          onPick={cut}
        />
        <ProjectIndex openId={reel?.id || ""} onPick={cut} />
      </section>

      <footer className="booth" data-station="decisions">
        {reel && <div className="tickets">
          {prompts.map((item) => (
            <button key={item.label} type="button" onClick={() => askPrompt(item)} disabled={ask.busy}>
              {item.label}
            </button>
          ))}
        </div>}
        <div className="booth-voice">
          {ask.hint && <p className="booth-hint" role="status">{ask.hint}</p>}
          <button
            type="button"
            className={ask.live ? "is-live" : ""}
            onClick={() => (ask.live ? ask.endConversation() : ask.speaking ? ask.stop() : ask.startConversation())}
          >
            {label}
          </button>
          <button type="button" onClick={() => setWriting((open) => !open)} aria-expanded={writing}>Write</button>
        </div>
        {writing && (
          <form
            onSubmit={(event) => {
              event.preventDefault()
              const text = ask.draft.trim()
              if (!text || ask.busy) return
              ask.submit(text, "room")
              setWriting(false)
            }}
          >
            <label className="sr-only" htmlFor="cinema-ask">Ask about the work</label>
            <input
              id="cinema-ask"
              value={ask.draft}
              onChange={(event) => ask.setDraft(event.target.value)}
              placeholder="Why should a team hire him?"
              maxLength={600}
            />
            <button type="submit" disabled={ask.busy || !ask.draft.trim()}>Ask</button>
          </form>
        )}
        <p className="booth-meta">{reel ? `${index + 1} of ${reels.length} · ← → to move` : "Introduction"} · Open to work · Indore · Agents can open a project and speak. They can’t invent a client or a number.</p>
      </footer>
    </div>
  )
}

function Intro({ ask, label, writing, setWriting, onStart, onOpen, onPrompt }) {
  const line = ask.scene?.line || ask.heard
  return (
    <section className="intro">
      <aside className="now-plate" aria-labelledby="now-title">
        <div>
          <p className="reel-kicker">Right now</p>
          <h2 id="now-title">What I am building</h2>
        </div>
        <ul>
          {now.map((id) => {
            const item = reelById(id)
            return (
              <li key={id} style={{ "--tint": item.tint }}>
                <button type="button" onClick={() => onOpen(id)}>
                  <span className="now-status">{item.status}</span>
                  <strong>{item.title}</strong>
                  <small>{item.line}</small>
                </button>
                {item.site && <a href={item.site} target="_blank" rel="noreferrer">Live ↗</a>}
              </li>
            )
          })}
        </ul>
      </aside>
      <div>
        <p className="reel-kicker">Software engineer · Indore · Open to work</p>
        <h1>Ayush Agrawal</h1>
        <p>I build tools where a wrong action is expensive, and a model is not allowed to make that call.</p>
        <div className="paths">
          <article>
            <p className="reel-kicker">With the agents</p>
            <h2>Speak, and the page opens.</h2>
            <p>Ask about the work. Situation, Decision, Work, and I hear you. The matching folder opens, and I answer. We can’t invent a client or a number.</p>
            <div className="intro-actions">
              <button
                type="button"
                className={ask.live ? "is-live" : ""}
                onClick={() => (ask.live ? ask.endConversation() : ask.speaking ? ask.stop() : ask.startConversation())}
              >
                {label}
              </button>
              <button type="button" onClick={() => setWriting((open) => !open)} aria-expanded={writing}>Write instead</button>
            </div>
            <div className="path-prompts">
              {prompts.map((item) => (
                <button key={item.label} type="button" onClick={() => onPrompt(item)} disabled={ask.busy}>{item.label}</button>
              ))}
            </div>
            {ask.hint && <p className="booth-hint" role="status">{ask.hint}</p>}
            {line && <p className="path-line" aria-live="polite">{line}</p>}
            {writing && (
              <form
                className="path-write"
                onSubmit={(event) => {
                  event.preventDefault()
                  const text = ask.draft.trim()
                  if (!text || ask.busy) return
                  ask.submit(text, "room")
                  setWriting(false)
                }}
              >
                <label className="sr-only" htmlFor="intro-ask">Ask about the work</label>
                <input
                  id="intro-ask"
                  value={ask.draft}
                  onChange={(event) => ask.setDraft(event.target.value)}
                  placeholder="Why should a team hire you?"
                  maxLength={600}
                />
                <button type="submit" disabled={ask.busy || !ask.draft.trim()}>Ask</button>
              </form>
            )}
          </article>
          <article>
            <p className="reel-kicker">By yourself</p>
            <h2>Open the folders.</h2>
            <p>Each folder is a project. Nothing speaks unless you ask. Use ← and → to move between them.</p>
            <div className="intro-actions">
              <button type="button" onClick={onStart}>Start with Hunch</button>
              <a href="#index">See all {reels.length}</a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

function ProjectIndex({ openId, onPick }) {
  const groups = [
    { id: "feature", label: "The work" },
    { id: "archive", label: "Early work" },
  ]
  return (
    <div className="project-index" id="index">
      {groups.map((group) => (
        <div key={group.id} className="index-group">
          <p className="reel-kicker">{group.label}</p>
          <ol>
            {reels.filter((item) => item.group === group.id).map((item) => (
              <li key={item.id} style={{ "--tint": item.tint }}>
                <button
                  type="button"
                  className={item.id === openId ? "is-open" : ""}
                  aria-current={item.id === openId ? "true" : undefined}
                  onClick={() => {
                    onPick(item.id)
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }}
                >
                  <span>{item.number}</span>
                  <strong>{item.title}</strong>
                  <small>{item.line}</small>
                  <em>{item.year}</em>
                </button>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  )
}

function FolderBox({ label, items, openId, watched, onPick }) {
  const entries = items.map((item, index) => ({ item, index, pulled: item.id === openId }))
  const resting = [...entries].filter((entry) => !entry.pulled).sort((a, b) => b.index - a.index)
  const open = entries.find((entry) => entry.pulled)
  return (
    <div className="filebox" role="group" aria-label={label}>
      <p>{label}</p>
      <svg className="filebox-svg" viewBox="0 190 1000 340">
        <ellipse className="cast-shadow" cx="500" cy="500" rx="290" ry="16" />
        <g transform="translate(500 392)">
          <rect className="slab" x="-360" y="-8" width="740" height="150" rx="46" transform="skewX(-10) translate(16 6)" />
          <g transform="skewX(-16)">
            <rect className="wall back" x="-236" y="-86" width="472" height="28" rx="12" />
            {resting.map((entry) => (
              <Folder key={entry.item.id} entry={entry} count={items.length} watched={watched} onPick={onPick} />
            ))}
            <defs>
              <mask id="face-cut" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse">
                <rect x="-248" y="8" width="496" height="102" rx="26" fill="#fff" />
                <rect x="-80" y="40" width="160" height="28" rx="14" fill="#000" />
              </mask>
            </defs>
            <rect className="lip" x="-248" y="-18" width="496" height="30" rx="15" />
            <rect className="cutout-well" x="-72" y="52" width="144" height="20" rx="10" />
            <rect className="wall front" x="-248" y="8" width="496" height="102" rx="26" mask="url(#face-cut)" />
            <path className="cutout-shine" d="M-58 68 Q0 78 58 68" />
            <rect data-perch="bin" x="-330" y="70" width="12" height="12" fill="transparent" />
            {open && <Folder entry={open} count={items.length} watched={watched} onPick={onPick} />}
          </g>
        </g>
      </svg>
    </div>
  )
}

function Folder({ entry, count, watched, onPick }) {
  const { item, index, pulled } = entry
  const seat = seatOf(index, count, pulled)
  const shape = folderPoints(seat.x, seat.y, pulled)
  const plateW = Math.max(78, item.title.length * 7.4 + 20)
  return (
    <g
      data-reel={item.id}
      className={`paper ${pulled ? "is-out" : ""} ${item.id === watched ? "is-watched" : ""}`}
      onClick={() => onPick(item.id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") onPick(item.id)
      }}
      role="button"
      tabIndex={0}
      aria-label={`${item.number} ${item.title}`}
      aria-pressed={pulled}
    >
      <title>{`${item.number} ${item.title}`}</title>
      <g className="sheet">
        <polygon className="spine" points={shape.spine} />
        <polygon points={shape.points} />
        {pulled && (
          <g className="nameplate">
            <rect x={shape.tabX} y={shape.tabY - 22} width={plateW} height="22" rx="5" />
            <text x={shape.tabX + plateW / 2} y={shape.tabY - 7} textAnchor="middle">{item.title}</text>
          </g>
        )}
        {pulled && (
          <polygon className="pointer" points={`${shape.cursor[0]},${shape.cursor[1]} ${shape.cursor[0] + 15},${shape.cursor[1] + 10} ${shape.cursor[0] + 6},${shape.cursor[1] + 13} ${shape.cursor[0] + 9},${shape.cursor[1] + 22}`} />
        )}
      </g>
    </g>
  )
}

function seatOf(index, count, pulled) {
  const t = count === 1 ? 0.5 : index / (count - 1)
  const x = -196 + t * 340 + (pulled ? -14 : 0)
  const y = pulled ? 14 : 6
  return { x, y }
}

function folderPoints(x, y, pulled) {
  const w = pulled ? 92 : 46
  const h = pulled ? 156 : 118
  const tabW = pulled ? 40 : 22
  const tabH = pulled ? 18 : 14
  const pack = (pts) => pts.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(" ")
  return {
    points: pack([
      [x, y],
      [x + w, y],
      [x + w, y - h],
      [x + tabW, y - h],
      [x + tabW, y - h - tabH],
      [x, y - h - tabH],
    ]),
    spine: pack([
      [x + w, y],
      [x + w + 5, y + 3],
      [x + w + 5, y - h + 3],
      [x + w, y - h],
    ]),
    cursor: [x + 28, y - h * 0.45],
    tabX: x + 2,
    tabY: y - h - tabH,
  }
}
