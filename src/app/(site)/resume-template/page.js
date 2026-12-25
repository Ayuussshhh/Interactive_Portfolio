import Link from "next/link"
import CopyText from "@/components/site/CopyText"
import ResumeSheet from "@/components/site/ResumeSheet"
import template from "@/content/resume-template.json"
import { breadcrumbs, jsonLd, personId, site, siteUrl, updated } from "@/lib/site"

const title = "Free software engineer resume template (Word, LaTeX)"
const description = "A free one-page software engineer resume template. Single column and ATS-friendly, for Word, Google Docs and LaTeX. No sign-up, no watermark."

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/resume-template" },
  openGraph: { title, description, url: "/resume-template", siteName: site.name, type: "article" },
}

const files = [
  ["Word", "docx", "/resume/software-engineer-resume-template.docx", "Also opens in Google Docs"],
  ["LaTeX", "tex", "/resume/software-engineer-resume-template.tex", "Works in Overleaf"],
  ["PDF", "pdf", "/resume/software-engineer-resume-template.pdf", "To see the finished page"],
]

const questions = [
  { q: "Is this resume template ATS-friendly?", a: "It is built to be. It uses one column, real text, standard section names and no tables, icons or text boxes, which are the things most often blamed for parsing errors. No template can promise a result, because every applicant tracking system reads files differently." },
  { q: "How do I use it in Google Docs?", a: "Download the Word file, upload it to Google Drive, then right-click it and choose Open with, Google Docs. Check that it still fits on one page." },
  { q: "How do I use it in Overleaf?", a: "Create a blank project in Overleaf, upload the .tex file and compile it. It uses only common packages." },
  { q: "Should a resume be one page?", a: "Most guides recommend one page if you have less than about five to ten years of experience. If yours runs over, cut your weakest point before you shrink the text." },
  { q: "Do I need to give credit?", a: "No. Use it, change it and share it. A link back is welcome and not required." },
]

function plain(data) {
  const lines = [data.name, data.headline, [data.location, ...data.contacts.map((item) => item.label)].join(" | ")]
  for (const section of data.sections) {
    lines.push("", section.title.toUpperCase())
    if (section.text) lines.push(section.text)
    for (const item of section.items || []) {
      lines.push([item.title, item.sub, item.right].filter(Boolean).join(" | "))
      if (item.text) lines.push(item.text)
      for (const point of item.points || []) lines.push(`- ${point}`)
    }
    for (const [name, text] of section.rows || []) lines.push(`${name}: ${text}`)
  }
  return lines.join("\n")
}

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CreativeWork",
      name: "One-page software engineer resume template",
      description,
      url: `${siteUrl}/resume-template`,
      dateModified: updated,
      isAccessibleForFree: true,
      author: { "@type": "Person", "@id": personId, name: site.name, url: siteUrl },
      encoding: files.map(([name, ext, path]) => ({ "@type": "MediaObject", name, fileFormat: ext, contentUrl: `${siteUrl}${path}` })),
    },
    { "@type": "FAQPage", mainEntity: questions.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) },
    breadcrumbs([["Résumé template", "/resume-template"]]),
  ],
}

export default function TemplatePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(graph)} />
      <section className="wrap template-head">
        <h1>Free software engineer resume template</h1>
        <p className="lead">This is the one-page layout I use for my own <Link href="/resume">résumé</Link>. It has one column and plain headings, so both people and applicant tracking systems (ATS) can read it. Copy it and make it yours.</p>
        <ul className="files">
          {files.map(([name, ext, path, note]) => (
            <li key={ext}><a className="btn dark" href={path} download>Download {name}</a><span>{note}</span></li>
          ))}
          <li><CopyText text={plain(template)} label="Copy as text" /><span>For online forms</span></li>
        </ul>
      </section>
      <div className="paper"><ResumeSheet data={template} /></div>
      <section className="wrap band split">
        <div>
          <h2>Why this layout works</h2>
          <dl className="rows">
            <div><dt>One column</dt><dd>Software reads it top to bottom in the right order. So does a tired recruiter.</dd></div>
            <div><dt>Dates on the right</dt><dd>Your timeline can be checked in one glance, without reading a sentence.</dd></div>
            <div><dt>Company in bold, tools in grey</dt><dd>The eye lands on where you worked first and what you used second.</dd></div>
            <div><dt>Standard headings</dt><dd>Experience, Projects, Skills and Education are the names parsers look for.</dd></div>
          </dl>
        </div>
        <div>
          <h2>How to fill it in</h2>
          <ol className="steps">
            <li>Start each point with what you did, then what changed because of it.</li>
            <li>Use a number only if you can explain how you got it.</li>
            <li>Mark estimates with “about”. It costs nothing and protects you in the interview.</li>
            <li>If you are a student with no work experience yet, move Education to the top.</li>
            <li>Link each project to something that opens. Test the links from a private window.</li>
            <li>Export to PDF and name the file with your own name.</li>
          </ol>
        </div>
      </section>
      <section className="wrap band rule">
        <h2>Questions about the template</h2>
        <div className="faq">{questions.map((item) => <div key={item.q}><h3>{item.q}</h3><p>{item.a}</p></div>)}</div>
      </section>
    </>
  )
}
