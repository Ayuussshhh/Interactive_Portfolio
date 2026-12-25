import Link from "next/link"
import { notFound } from "next/navigation"
import Proof from "@/components/site/Proof"
import { work, workBySlug } from "@/content/work"
import { breadcrumbs, jsonLd, personId, site, siteUrl, updated } from "@/lib/site"

export const dynamicParams = false

export function generateStaticParams() {
  return work.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const item = workBySlug(slug)
  if (!item) return {}
  const title = `${item.title}: ${item.kind} case study`
  const url = `/work/${slug}`
  return {
    title,
    description: item.seo,
    alternates: { canonical: url },
    openGraph: { title, description: item.seo, url, siteName: site.name, type: "article", modifiedTime: updated, authors: [site.name] },
  }
}

export default async function CaseStudy({ params }) {
  const { slug } = await params
  const item = workBySlug(slug)
  if (!item) notFound()
  const next = work[(work.indexOf(item) + 1) % work.length]
  const source = item.links.find(([label]) => label === "Source")?.[1]
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: `${item.title}: ${item.line}`,
        description: item.seo,
        url: `${siteUrl}/work/${slug}`,
        dateModified: updated,
        author: { "@type": "Person", "@id": personId, name: site.name, url: siteUrl },
        about: { "@type": "SoftwareSourceCode", name: item.title, description: item.summary, codeRepository: source, programmingLanguage: item.stack.filter((name) => ["Rust", "Python", "TypeScript"].includes(name)) },
      },
      breadcrumbs([[item.title, `/work/${slug}`]]),
    ],
  }
  return (
    <article className="study">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(graph)} />
      <header className="wrap study-head">
        <div>
          <p className="links"><Link href="/#work">All work</Link></p>
          <h1>{item.title}</h1>
          <p className="case-line">{item.line}</p>
          <p>{item.summary}</p>
          <p className="actions">{item.links.map(([label, href], index) => <a key={href} className={`btn ${index ? "line" : "dark"}`} href={href}>{label}</a>)}</p>
        </div>
        <dl className="rows">
          <div><dt>Role</dt><dd>{item.role}</dd></div>
          <div><dt>Year</dt><dd>{item.year}</dd></div>
          <div><dt>Built with</dt><dd>{item.stack.join(", ")}</dd></div>
        </dl>
      </header>
      <div className="wrap study-proof"><Proof slug={slug} /></div>
      <div className="wrap study-body">
        <section>
          <h2>The problem</h2>
          <div>{item.problem.map((text) => <p key={text}>{text}</p>)}</div>
        </section>
        <section>
          <h2>What I decided</h2>
          <div>{item.decisions.map((part) => <div key={part.title}><h3>{part.title}</h3><p>{part.text}</p></div>)}</div>
        </section>
        <section>
          <h2>Results</h2>
          <dl className="results">{item.results.map(([value, text]) => <div key={text}><dt>{value}</dt><dd>{text}</dd></div>)}</dl>
        </section>
        <section>
          <h2>What it can’t do yet</h2>
          <div><p>{item.limits}</p></div>
        </section>
      </div>
      <nav className="wrap next" aria-label="Next case study">
        <Link href={`/work/${next.slug}`}><span>Next: {next.title}</span><strong>{next.line}</strong></Link>
      </nav>
    </article>
  )
}
