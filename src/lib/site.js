export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.ayushhh.me").replace(/\/$/, "")

// Change this when the content changes. The sitemap and structured data use it.
export const updated = "2026-12-25"

export const site = {
  name: "Ayush Agrawal",
  title: "Ayush Agrawal | Full-stack and backend software engineer",
  description:
    "Software engineer in Indore, India. Full-stack products, backends and open-source developer tools in Rust, Python and TypeScript. Available full-time now.",
  email: "agrawalayush.3075@gmail.com",
  links: {
    github: "https://github.com/Ayuussshhh",
    linkedin: "https://www.linkedin.com/in/ayush-agrawal-869940290",
  },
}

export const personId = `${siteUrl}/#person`

export function jsonLd(data) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") }
}

export function breadcrumbs(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...items].map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${siteUrl}${path === "/" ? "" : path}`,
    })),
  }
}
