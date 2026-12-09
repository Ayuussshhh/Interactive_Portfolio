import localFont from "next/font/local"
import { site, siteUrl } from "@/lib/site"
import "./globals.css"
import "./cinema.css"

// Self-hosted variable fonts (SIL Open Font License), so builds never fetch from Google Fonts.
const inter = localFont({
  src: "./fonts/inter-normal.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
})

const newsreader = localFont({
  src: [
    { path: "./fonts/newsreader-normal.woff2", weight: "200 800", style: "normal" },
    { path: "./fonts/newsreader-italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-news",
  display: "swap",
})

export const viewport = {
  themeColor: "#07090b",
  width: "device-width",
  initialScale: 1,
}

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.links.github }],
  creator: site.name,
  keywords: [
    "Ayush Agrawal",
    "software engineer",
    "Indore",
    "Hunch",
    "Mandate",
    "Rust",
    "Tauri",
    "PostgreSQL",
    "developer tools",
    "AI systems",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: site.title,
    description: "Software that makes other software safer, and easier to work with.",
    url: "/",
    siteName: site.name,
    locale: "en_IN",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: "Software that makes other software safer, and easier to work with.",
  },
}

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: siteUrl,
  jobTitle: "Software engineer",
  address: { "@type": "PostalAddress", addressLocality: "Indore", addressRegion: "Madhya Pradesh", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "Express Solutions Lab", url: "https://expresssolutionslab.com" },
  sameAs: [site.links.github, site.links.linkedin, "https://lazur.app"],
  knowsAbout: ["Rust", "Tauri", "PostgreSQL", "Next.js", "Python", "FastAPI", "Search", "AI safety"],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${newsreader.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  )
}
