import { Inter, Newsreader } from "next/font/google"
import "./globals.css"
import "./experience.css"
import "./cinema.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  variable: "--font-news",
  display: "swap",
})

export const viewport = {
  themeColor: "#07090b",
  width: "device-width",
  initialScale: 1,
}

export const metadata = {
  title: "Ayush Agrawal",
  description:
    "Software engineer in Indore. I build developer tools, databases, and AI systems that have to show their reasons.",
  openGraph: {
    title: "Ayush Agrawal",
    description: "Software that makes other software safer, and easier to work with.",
    type: "website",
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${newsreader.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
