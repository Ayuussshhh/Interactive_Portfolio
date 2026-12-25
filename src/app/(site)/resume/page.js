import Link from "next/link"
import ResumeSheet from "@/components/site/ResumeSheet"
import resume from "@/content/resume.json"
import { breadcrumbs, jsonLd, personId, site, siteUrl, updated } from "@/lib/site"

const title = "Résumé: full-stack and backend engineer"
const description = "One-page résumé of Ayush Agrawal, software engineer in Indore. Full-stack, backend and developer tools, with 18 months in SAP and ERP. PDF download."

export const metadata = {
  title,
  description,
  alternates: { canonical: "/resume" },
  openGraph: { title: `${title} | ${site.name}`, description, url: "/resume", siteName: site.name, type: "profile" },
}

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "ProfilePage", url: `${siteUrl}/resume`, name: title, dateModified: updated, mainEntity: { "@type": "Person", "@id": personId, name: site.name, url: siteUrl, jobTitle: "Software engineer", sameAs: [site.links.github, site.links.linkedin] } },
    breadcrumbs([["Résumé", "/resume"]]),
  ],
}

export default function ResumePage() {
  return (
    <div className="paper">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(graph)} />
      <div className="wrap paper-bar">
        <p className="actions">
          <a className="btn dark" href="/resume/Ayush-Agrawal-Resume.pdf" download>Download PDF</a>
          <a className="btn line" href={`mailto:${site.email}`}>Email me</a>
        </p>
        <p>Like the layout? <Link href="/resume-template">Get it as a free template</Link>.</p>
      </div>
      <ResumeSheet data={resume} heading="h1" />
    </div>
  )
}
