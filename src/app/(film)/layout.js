import localFont from "next/font/local"
import { site, siteUrl } from "@/lib/site"
import "./globals.css"
import "./cinema.css"

// Self-hosted variable fonts (SIL Open Font License), so builds never fetch from Google Fonts.
const inter = localFont({
  src: "../fonts/inter-normal.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
})

const newsreader = localFont({
  src: [
    { path: "../fonts/newsreader-normal.woff2", weight: "200 800", style: "normal" },
    { path: "../fonts/newsreader-italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-news",
  display: "swap",
})

export const viewport = {
  themeColor: "#07090b",
  width: "device-width",
  initialScale: 1,
}

// The spoken version of the portfolio. The home page is the one search engines should show.
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: `Talk to the work | ${site.name}`,
  description: "Ask a voice agent about Ayush Agrawal's projects and watch the matching one open.",
  robots: { index: false, follow: true },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${newsreader.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
