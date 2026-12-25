import { work } from "@/content/work"
import { siteUrl, updated } from "@/lib/site"

export default function sitemap() {
  const paths = ["", "/resume", "/resume-template", ...work.map((item) => `/work/${item.slug}`)]
  return paths.map((path) => ({ url: `${siteUrl}${path}`, lastModified: updated }))
}
