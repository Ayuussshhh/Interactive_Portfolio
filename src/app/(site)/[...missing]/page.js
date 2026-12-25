import { notFound } from "next/navigation"

// The site has two root layouts, so unmatched URLs are caught here to show the styled 404 page.
export default function Missing() {
  notFound()
}
