import { ImageResponse } from "next/og"

export const alt = "Ayush Agrawal — software engineer building Hunch, Mandate, and Lazur"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const building = [
  ["Hunch", "Find the file you half remember", "#d7ff4a"],
  ["Mandate", "The policy decides the payment", "#6ef0d2"],
  ["Lazur", "Co-founding an AI buddy", "#b8ff6a"],
]

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "radial-gradient(circle at 15% 10%, rgba(215,255,74,0.18), transparent 520px), #07090b",
          color: "#f6f1e7",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#8d877c", fontFamily: "sans-serif" }}>
          SOFTWARE ENGINEER · INDORE · OPEN TO WORK
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, letterSpacing: -4, lineHeight: 1 }}>Ayush Agrawal</div>
          <div style={{ marginTop: 24, fontSize: 34, color: "#c8c2b6", fontFamily: "sans-serif", maxWidth: 940 }}>
            Tools where a wrong action is expensive, and a model is not allowed to make that call.
          </div>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          {building.map(([name, line, tint]) => (
            <div
              key={name}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                padding: "18px 22px",
                border: "1px solid rgba(246,241,231,0.16)",
                borderRadius: 16,
              }}
            >
              <div style={{ display: "flex", fontSize: 30, color: tint }}>{name}</div>
              <div style={{ display: "flex", fontSize: 20, color: "#c8c2b6", fontFamily: "sans-serif", marginTop: 6 }}>{line}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size
  )
}
