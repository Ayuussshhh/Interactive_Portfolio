import { workBySlug } from "@/content/work"
import { shareImage } from "@/lib/share"

export { size } from "@/lib/share"
export const alt = "Case study by Ayush Agrawal"
export const contentType = "image/png"

export default async function Image({ params }) {
  const { slug } = await params
  const item = workBySlug(slug)
  return shareImage(item?.title || "Ayush Agrawal", item?.line || "", "A case study by Ayush Agrawal, software engineer. ayushhh.me")
}
