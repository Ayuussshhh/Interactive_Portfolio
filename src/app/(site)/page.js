import Image from "next/image"
import Link from "next/link"
import Proof from "@/components/site/Proof"
import photo from "../../../public/media/ayush-agrawal.jpg"
import resume from "@/content/resume.json"
import { awards, broken, faqs, more, roles, work } from "@/content/work"
import { jsonLd, personId, site, siteUrl, updated } from "@/lib/site"

export const metadata = {
  alternates: { canonical: "/" },
  openGraph: { title: site.title, description: site.description, url: "/", siteName: site.name, locale: "en_IN", type: "profile" },
}

const facts = [
  ["20,000–30,000", "registrations handled by Citronics in its first year (estimated)", "/work/citronics"],
  ["54", "PostgreSQL statements checked against a real server for SchemaRisk", "/work/schemarisk"],
  ["0 of 55", "test attacks reached their goal with PromptGuard on (simulated agent)", "/work/promptguard"],
  ["18 months", "of industry experience in SAP and ERP software", "#experience"],
]

const experience = resume.sections.find((section) => section.title === "Experience").items
const skills = resume.sections.find((section) => section.title === "Technical skills").rows

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: site.name, publisher: { "@id": personId } },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: siteUrl,
      name: site.title,
      dateModified: updated,
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        url: siteUrl,
        image: `${siteUrl}/media/ayush-agrawal.jpg`,
        email: `mailto:${site.email}`,
        description: site.description,
        jobTitle: "Software engineer",
        address: { "@type": "PostalAddress", addressLocality: "Indore", addressRegion: "Madhya Pradesh", addressCountry: "IN" },
        affiliation: { "@type": "CollegeOrUniversity", name: "Chamelidevi Institute of Technology and Management" },
        knowsAbout: ["Rust", "Python", "TypeScript", "FastAPI", "React", "Next.js", "PostgreSQL", "Tauri", "SAP Business One", "Prompt injection", "Semantic search"],
        sameAs: [site.links.github, site.links.linkedin],
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
    },
  ],
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(graph)} />

      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <h1>Ayush Agrawal, software engineer</h1>
            <p className="lead">
              I build full-stack products, backends and developer tools. I learn fastest by building something, breaking it, and finding out why it broke.
            </p>
            <p className="actions">
              <Link className="btn light" href="/resume">See my résumé</Link>
              <a className="btn ghost" href={`mailto:${site.email}`}>Email me</a>
            </p>
            <p className="avail">Available full-time now. Indore, remote, or relocating. Graduating May 2027.</p>
          </div>
          <div className="portrait">
            <Image src={photo} alt="Ayush Agrawal, in a dark shirt and sunglasses, sitting on an embroidered swing" sizes="(max-width: 600px) 90vw, 430px" preload />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="pip" src="/media/pip.svg" width="720" height="770" alt="" />
          </div>
        </div>
      </section>

      <section className="facts" aria-label="Results in numbers">
        <ul className="wrap">
          {facts.map(([value, text, href]) => (
            <li key={value}><Link href={href}><strong>{value}</strong><span>{text}</span></Link></li>
          ))}
        </ul>
      </section>

      <section className="wrap band">
        <h2>Where I can help your team</h2>
        <div className="roles two">
          {roles.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <p className="stack">{item.tools}</p>
              <p className="links"><Link href={item.proof[1]}>{item.proof[0]}</Link></p>
            </article>
          ))}
        </div>
      </section>

      <section className="dark">
        <div className="wrap band">
          <h2>I break things to understand them</h2>
          <p className="intro">When something looks complex, I build a small version and push it until it fails. Then I know how it works. Three times that turned into a project:</p>
          <div className="roles">
            {broken.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <p className="learned"><strong>What I learned:</strong> {item.learned}</p>
                <p className="links"><Link href={item.href}>See {item.name}</Link></p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap band" id="work">
        <h2>Selected work</h2>
        <p className="intro">Each project opens a short case study: the problem, the decisions, the results, and what it still can’t do.</p>
        <div className="cases">
          {work.map((item) => (
            <article key={item.slug} id={item.slug} className="case">
              <div className="case-copy">
                <p className="meta">{item.kind}, {item.year}. {item.role}.</p>
                <h3><Link href={`/work/${item.slug}`}>{item.title}</Link></h3>
                <p className="case-line">{item.line}</p>
                <p>{item.summary}</p>
                <p className="stack">{item.stack.slice(0, 5).join(", ")}</p>
                <p className="links">
                  <Link href={`/work/${item.slug}`}>Read the {item.title} case study</Link>
                  {item.links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
                </p>
              </div>
              <Proof slug={item.slug} />
            </article>
          ))}
        </div>
      </section>

      <section className="tint" id="experience">
        <div className="wrap band">
          <h2>Experience</h2>
          <div className="jobs">
            {experience.map((job) => (
              <article key={job.title + job.right}>
                <div>
                  <h3><a href={job.href}>{job.title}</a></h3>
                  <p>{job.sub}</p>
                  <p className="meta">{job.right}</p>
                </div>
                {job.points && <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>}
              </article>
            ))}
            <article>
              <div>
                <h3>Education</h3>
                <p className="meta">2023 – May 2027 (expected)</p>
              </div>
              <p>B.Tech in Computer Science and Engineering, Chamelidevi Institute of Technology and Management, RGPV, Indore.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="wrap band split">
        <div>
          <h2>Skills</h2>
          <dl className="rows">{skills.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
        </div>
        <div>
          <h2>Hackathons and research</h2>
          <dl className="rows">{awards.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
        </div>
      </section>

      <section className="wrap band rule">
        <h2>More projects</h2>
        <ul className="more">
          {more.map((item) => (
            <li key={item.id} id={item.id}><a href={item.href}><strong>{item.title}</strong><span>{item.text}</span><small>{item.stack}</small></a></li>
          ))}
        </ul>
      </section>

      <section className="wrap band rule" id="faq">
        <h2>Quick answers for recruiters</h2>
        <div className="faq">
          {faqs.map((item) => <div key={item.q}><h3>{item.q}</h3><p>{item.a}</p></div>)}
        </div>
        <p className="links"><Link href="/resume-template">Get the free résumé template</Link></p>
      </section>
    </>
  )
}
