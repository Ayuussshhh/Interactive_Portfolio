import Link from "next/link"
import localFont from "next/font/local"
import { site, siteUrl } from "@/lib/site"
import CopyText from "@/components/site/CopyText"
import "./site.css"

// Self-hosted variable fonts (SIL Open Font License), so builds never fetch from Google Fonts.
const inter = localFont({ src: "../fonts/inter-normal.woff2", weight: "100 900", variable: "--font-body", display: "swap" })
const grotesk = localFont({ src: "../fonts/schibsted-grotesk.woff2", weight: "400 900", variable: "--font-head", display: "swap" })

const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Software engineer role")}`

export const viewport = { themeColor: "#0c3b2e", width: "device-width", initialScale: 1 }

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  openGraph: { siteName: site.name, locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image" },
}

export default function SiteLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="top">
          <div className="wrap">
            <Link className="brand" href="/">Ayush Agrawal</Link>
            <nav aria-label="Main">
              <Link href="/#work">Work</Link>
              <Link href="/#experience">Experience</Link>
              <Link href="/resume">Résumé</Link>
              <Link className="contact" href="/#contact">Contact</Link>
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="foot" id="contact">
          <div className="wrap">
            <div>
              <h2>Have a role in mind?</h2>
              <p>Tell me what you are building and what keeps breaking. I’m available full-time now, remote or on-site, and open to relocating.</p>
              <p className="actions">
                <a className="btn light" href={mailto}>Email {site.email}</a>
                <CopyText className="btn ghost" text={site.email} label="Copy email" failed={site.email} />
                <a className="btn ghost" href={site.links.linkedin}>LinkedIn</a>
                <a className="btn ghost" href={site.links.github}>GitHub</a>
              </p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/pip-bloom.svg" width="720" height="770" alt="" loading="lazy" />
          </div>
          <div className="wrap small">
            <span>Ayush Agrawal, Indore, India</span>
            <Link href="/resume">Résumé</Link>
            <Link href="/resume-template">Free résumé template</Link>
            <Link href="/play" prefetch={false}>Talk to the voice version of this site</Link>
          </div>
        </footer>
      </body>
    </html>
  )
}
