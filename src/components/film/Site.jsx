"use client"

import { AskProvider } from "./Ask"
import Cinema from "./Cinema"

export default function Site() {
  return (
    <AskProvider>
      <Cinema />
    </AskProvider>
  )
}
