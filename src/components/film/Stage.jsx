"use client"

import { useEffect, useState, useSyncExternalStore } from "react"
import { avatars, avatarById } from "@/content/avatars"
import { chapters, connections, profile, supportingWork } from "@/content/film"
import { useAsk } from "./Ask"
import { ConnectionMap, SceneVisual } from "./Scenes"

const voiceBriefs = {
  situation: "The moment he was stuck",
  decision: "What was allowed to decide",
  work: "What shipped",
  ayush: "In his own words",
}

function routeFromHash(hash) {
  const [id, lensId] = hash.replace("#", "").split("/")
  const named = ["situation", "decision", "work", "ayush"].includes(lensId) ? lensId : null
  if (!id || id === "top") return { view: "intro", index: 0, lens: "ayush" }
  if (id === "about") return { view: "profile", index: 0, lens: "ayush" }
  if (id === "connections") return { view: "connections", index: 0, lens: "work" }
  const index = chapters.findIndex((chapter) => chapter.id === id)
  if (index >= 0) return { view: "chapter", index, lens: named || "situation" }
  return { view: "intro", index: 0, lens: "ayush" }
}

function chapterHash(id, lens) {
  return lens && lens !== "situation" ? `#${id}/${lens}` : `#${id}`
}

function subscribeRoute(callback) {
  window.addEventListener("hashchange", callback)
  window.addEventListener("popstate", callback)
  window.addEventListener("app-route", callback)
  return () => {
    window.removeEventListener("hashchange", callback)
    window.removeEventListener("popstate", callback)
    window.removeEventListener("app-route", callback)
  }
}

function go(hash) {
  const next = hash.startsWith("#") ? hash : `#${hash}`
  if (window.location.hash === next) return false
  history.pushState(null, "", next)
  window.dispatchEvent(new Event("app-route"))
  return true
}

function directScene(nextScene) {
  if (!nextScene?.id) return
  if (nextScene.id === "connections") {
    go("connections")
    return
  }
  const next = chapters.findIndex((item) => item.id === nextScene.id)
  if (next < 0) return
  const nextLens = nextScene.avatar && chapters[next].lenses[nextScene.avatar] ? nextScene.avatar : "situation"
  go(chapterHash(chapters[next].id, nextLens).slice(1))
}

export default function Stage() {
  const ask = useAsk()
  const hash = useSyncExternalStore(subscribeRoute, () => window.location.hash, () => "")
  const route = routeFromHash(hash)
  const view = route.view
  const index = route.index
  const lens = route.lens
  const [link, setLink] = useState(0)
  const { registerDirector } = ask
  const chapter = chapters[index]
  const copy = chapter.lenses[lens] || chapter.lenses.situation
  const connection = connections[link]
  const answerHere =
    Boolean(ask.scene?.line) &&
    ((view === "chapter" && ask.scene.id === chapter.id) ||
      (view === "connections" && ask.scene.id === "connections"))

  useEffect(() => registerDirector(directScene), [registerDirector])

  useEffect(() => {
    function onClick(event) {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = event.target instanceof Element ? event.target.closest("a") : null
      if (!anchor || anchor.target === "_blank") return
      const url = new URL(anchor.href, window.location.href)
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return
      if (!url.hash || url.hash === "#content") return
      event.preventDefault()
      event.stopPropagation()
      go(url.hash)
    }
    function onKey(event) {
      const target = event.target
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target?.isContentEditable) return
      const current = routeFromHash(window.location.hash)
      if (event.key === "Escape") {
        window.location.hash = "top"
        return
      }
      if (current.view !== "chapter") return
      const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
      if (!step) return
      const next = Math.min(chapters.length - 1, Math.max(0, current.index + step))
      window.location.hash = chapterHash(chapters[next].id, current.lens)
    }
    window.addEventListener("click", onClick, true)
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("click", onClick, true)
      window.removeEventListener("keydown", onKey)
    }
  }, [])

  function selectLens(id) {
    go(chapterHash(chapter.id, id).slice(1))
    ask.setAvatar(id)
  }

  const activeIds = ask.scene?.id === "connections" && ask.scene.show?.length
    ? ask.scene.show
    : [connection.from, connection.to]

  return (
    <div className="experience" data-view={view} data-lens={lens} data-speaker={lens}>
      <div className="ambient-grid" aria-hidden />
      <div className="ambient-glow" aria-hidden />
      <a className="skip-link" href="#content">Skip to content</a>

      <header className="experience-header">
        <a className="identity" href="#top">
          <span>AA</span>
          <span>
            <strong>Ayush <span>Agrawal</span></strong>
            <small>Software engineer · Indore</small>
          </span>
        </a>
        <nav aria-label="Portfolio">
          <a className={view === "chapter" ? "is-active" : ""} href="#atlas">Work</a>
          <a className={view === "connections" ? "is-active" : ""} href="#connections">Connections</a>
          <a className={view === "profile" ? "is-active" : ""} href="#about">About</a>
        </nav>
        <div className="header-end">
          <div className="header-links">
            {profile.links.slice(0, 2).map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer">{item.label}</a>
            ))}
          </div>
          <VoiceCapsule />
        </div>
      </header>

      <main className="experience-main" id="content">
        {view === "intro" && (
          <>
            <section className="intro-view">
              <div className="intro-copy">
                <p className="micro-label"><span>Portfolio / 2026</span><span>Indore, India</span></p>
                <h1>Ayush Agrawal</h1>
                <p className="hero-lede">Before software acts, something has to decide.</p>
                <p className="intro-thesis">
                  I build the layer between a risky action and the person who needs to understand it — across search, databases, graphs, and AI.
                </p>
                <ul className="intro-facts">
                  <li>Open to work</li>
                  <li>Express Solutions Lab</li>
                  <li>Computer science, CDGI</li>
                </ul>
              </div>
              <ol className="selected-work">
                {chapters.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>
                      <span>{item.number}</span>
                      <strong>{item.project}</strong>
                      <em>{item.summary}</em>
                      <small>{item.stack}</small>
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          </>
        )}

        {view === "chapter" && (
          <section className="chapter-view">
            <nav className="chapter-rail" aria-label="Selected work">
              {chapters.map((item, itemIndex) => (
                <a
                  key={item.id}
                  href={chapterHash(item.id, lens)}
                  className={itemIndex === index ? "is-active" : ""}
                  aria-current={itemIndex === index ? "true" : undefined}
                >
                  <span>{item.number}</span>
                  <strong>{item.project}</strong>
                </a>
              ))}
            </nav>

            <article className="chapter-copy">
              <div className="chapter-meta">
                <span>{chapter.number} · {chapter.project}</span>
                <span>{chapter.year}</span>
              </div>
              <p className="chapter-signal">{chapter.signal}</p>
              <div className="lens-switch" role="tablist" aria-label="Ways to read this project">
                {avatars.map((voice) => (
                  <button
                    key={voice.id}
                    type="button"
                    role="tab"
                    aria-selected={lens === voice.id}
                    className={lens === voice.id ? "is-active" : ""}
                    onClick={() => selectLens(voice.id)}
                  >
                    {voice.name}
                  </button>
                ))}
              </div>
              <p className="lens-duty">{voiceBriefs[lens]}</p>
              <h2>{copy.title}</h2>
              <p className="chapter-body">{copy.body}</p>
              <p className="chapter-credit">{chapter.credit} · {chapter.stack}</p>
              <div className="evidence-strip">
                {chapter.evidence.map((item) => (
                  <div key={item.label}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
              <div className="chapter-actions">
                <button
                  type="button"
                  onClick={() => ask.submit(chapter.prompt, lens)}
                  disabled={ask.busy}
                >
                  {ask.busy ? "Reading…" : `Hear ${avatarById(lens).name}`}
                </button>
                {chapter.href && (
                  <a href={chapter.href} target="_blank" rel="noreferrer">
                    Repository ↗
                  </a>
                )}
              </div>
            </article>

            <div className="scene-frame">
              <SceneVisual
                key={chapter.id}
                chapter={chapter}
                lens={lens}
                busy={ask.phase === "thinking" || ask.phase === "speaking"}
              />
              {answerHere && (
                <p className="scene-caption" aria-live="polite">
                  <strong>{avatarById(ask.scene.avatar || lens).name}</strong>
                  {ask.scene.line}
                  {(ask.phase === "thinking" || ask.phase === "speaking") && <i className="caret" aria-hidden />}
                </p>
              )}
            </div>

            <div className="chapter-stepper">
              {index > 0 ? (
                <a href={chapterHash(chapters[index - 1].id, lens)}>← Previous</a>
              ) : (
                <span className="is-disabled">← Previous</span>
              )}
              <span>{index + 1} of {chapters.length}</span>
              {index < chapters.length - 1 ? (
                <a href={chapterHash(chapters[index + 1].id, lens)}>Next →</a>
              ) : (
                <span className="is-disabled">Next →</span>
              )}
            </div>
          </section>
        )}

        {view === "connections" && (
          <section className="connections-view">
            <div className="connections-copy">
              <p className="micro-label"><span>One instinct / four systems</span></p>
              <h2>Different failures. The same boundary.</h2>
              <p>
                Find missing context. Prove impact. Score the change. Refuse untrusted input. The model can explain every path. It does not own the verdict.
              </p>
              <p className="connection-focus">{connection.label}</p>
              {answerHere && (
                <p className="spoken-line" aria-live="polite">
                  {ask.scene.line}
                  {(ask.phase === "thinking" || ask.phase === "speaking") && <i className="caret" aria-hidden />}
                </p>
              )}
              <div className="connection-reasons">
                {connections.map((item, itemIndex) => (
                  <button
                    type="button"
                    key={`${item.from}-${item.to}`}
                    className={itemIndex === link ? "is-active" : ""}
                    onClick={() => setLink(itemIndex)}
                  >
                    <span>{item.from} ↔ {item.to}</span>
                    <strong>{item.label}</strong>
                  </button>
                ))}
              </div>
              <div className="chapter-actions">
                <button
                  type="button"
                  onClick={() => ask.submit(`Explain the connection between ${connection.from} and ${connection.to}.`, "work")}
                  disabled={ask.busy}
                >
                  {ask.busy ? "Reading…" : "Hear this connection"}
                </button>
              </div>
            </div>
            <ConnectionMap activeIds={activeIds} />
          </section>
        )}

        {view === "profile" && (
          <section className="profile-view">
            <div className="profile-intro">
              <p className="micro-label"><span>About</span></p>
              <h2>Early in my career, and already careful about where software gets authority.</h2>
              <p>{profile.fit}</p>
              <p>{profile.bio}</p>
              <div className="profile-facts">
                <span>{profile.location}</span>
                <span>{profile.education}</span>
                <span>{profile.availability}</span>
              </div>
              <div className="profile-links">
                {profile.links.map((item) => (
                  <a key={item.label} href={item.href} target="_blank" rel="noreferrer">{item.label} ↗</a>
                ))}
              </div>
            </div>
            <div className="supporting-work">
              <p>Other places the same instinct shows up</p>
              {supportingWork.map((item, itemIndex) => (
                <a key={item.name} href={item.href} target="_blank" rel="noreferrer">
                  <span>{String(itemIndex + 1).padStart(2, "0")}</span>
                  <strong>{item.name}</strong>
                  <p>{item.note}</p>
                  <i aria-hidden>↗</i>
                </a>
              ))}
            </div>
          </section>
        )}

        <footer className="site-foot">
          <p>Ayush Agrawal · Indore · Open to work</p>
          <p>
            {profile.links.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer">{item.label}</a>
            ))}
          </p>
        </footer>
      </main>
    </div>
  )
}

function VoiceCapsule() {
  const ask = useAsk()
  const [writing, setWriting] = useState(false)
  const label = ask.live && ask.phase === "listening"
    ? "Listening"
    : ask.phase === "thinking"
      ? "Reading"
      : ask.live
        ? "End"
        : ask.speaking
          ? "Stop"
          : "Speak"

  function onVoice() {
    if (ask.live) ask.endConversation()
    else if (ask.speaking) ask.stop()
    else ask.startConversation()
  }

  return (
    <div className="voice-capsule" data-phase={ask.phase}>
      {ask.hint && <p className="voice-hint" role="status">{ask.hint}</p>}
      {(ask.phase === "listening" || ask.phase === "thinking") && (
        <p className="voice-live" aria-live="polite">
          {ask.phase === "listening" ? (ask.heard || "Listening. Speak naturally.") : "Following that into the work."}
        </p>
      )}
      <div className="voice-bar">
        <button
          type="button"
          className={`speak-button ${ask.live ? "is-live" : ""}`}
          onClick={onVoice}
        >
          <span className="voice-wave" data-speaking={ask.phase === "speaking" || ask.phase === "listening"} aria-hidden>
            <i /><i /><i /><i /><i />
          </span>
          {label}
        </button>
        {ask.audioUrl && (
          <button type="button" className="ghost-button" onClick={ask.speaking ? ask.stop : ask.replay}>
            {ask.speaking ? "Stop" : "Replay"}
          </button>
        )}
        <button
          type="button"
          className="ghost-button"
          aria-expanded={writing}
          onClick={() => setWriting((open) => !open)}
        >
          Write
        </button>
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
          <label className="sr-only" htmlFor="ask-write">Ask about the work</label>
          <input
            id="ask-write"
            value={ask.draft}
            onChange={(event) => ask.setDraft(event.target.value)}
            placeholder="Ask about the work"
            maxLength={600}
            autoComplete="off"
          />
          <button type="submit" disabled={ask.busy || !ask.draft.trim()}>Ask</button>
        </form>
      )}
    </div>
  )
}
