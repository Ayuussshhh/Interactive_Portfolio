import { ImageResponse } from "next/og"

export const size = { width: 1200, height: 630 }

export function shareImage(title, line, foot, photo) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", padding: "72px 80px", background: "#0c3b2e", color: "#ffffff" }}>
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt="" width={372} height={420} style={{ position: "absolute", right: 72, top: 72, borderRadius: 24 }} />
        )}
        <div style={{ display: "flex", flexDirection: "column", width: photo ? 660 : 1040 }}>
          <div style={{ fontSize: photo ? 92 : 104, letterSpacing: -4, lineHeight: 1 }}>{title}</div>
          <div style={{ marginTop: 32, fontSize: photo ? 40 : 46, lineHeight: 1.25, color: "#a9e8b5", maxWidth: 980 }}>{line}</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#ffffff" }}>{foot}</div>
      </div>
    ),
    size
  )
}
