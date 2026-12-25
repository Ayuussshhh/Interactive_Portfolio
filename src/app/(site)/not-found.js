import Link from "next/link"

export const metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <section className="wrap band">
      <h1>This page doesn’t exist</h1>
      <p className="intro">The link may be old. My projects are on the home page.</p>
      <p className="actions"><Link className="btn dark" href="/#work">See my work</Link><Link className="btn line" href="/resume">See my résumé</Link></p>
    </section>
  )
}
