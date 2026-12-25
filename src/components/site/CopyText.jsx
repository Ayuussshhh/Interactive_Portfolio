"use client"

import { useState } from "react"

export default function CopyText({ text, label, className = "btn line", failed = "Your browser blocked copying. Use the Word file." }) {
  const [state, setState] = useState("")
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setState("Copied")
    } catch {
      setState(failed)
    }
    window.setTimeout(() => setState(""), 2500)
  }
  return <button type="button" className={className} onClick={copy} aria-live="polite">{state || label}</button>
}
