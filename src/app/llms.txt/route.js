import { faqs, more, work } from "@/content/work"
import { site, siteUrl } from "@/lib/site"

export const dynamic = "force-static"

// A plain-text summary for AI assistants that look for one. Google Search does not use this file.
export function GET() {
  const text = [
    `# ${site.name}`,
    `> ${site.description}`,
    `Contact: ${site.email}, ${site.links.linkedin}, ${site.links.github}`,
    "## Answers",
    ...faqs.map((item) => `- ${item.q} ${item.a}`),
    "## Case studies",
    ...work.map((item) => `- [${item.title}](${siteUrl}/work/${item.slug}): ${item.summary} Limits: ${item.limits}`),
    "## Other projects",
    ...more.map((item) => `- [${item.title}](${item.href}): ${item.text}`),
    "## Pages",
    `- [Résumé](${siteUrl}/resume)`,
    `- [Free software engineer résumé template](${siteUrl}/resume-template)`,
  ].join("\n\n")
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
