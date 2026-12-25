import { readFile } from "node:fs/promises"
import path from "node:path"
import { shareImage } from "@/lib/share"

export { size } from "@/lib/share"
export const alt = "Ayush Agrawal, software engineer. Open to work."
export const contentType = "image/png"

export default async function Image() {
  const photo = await readFile(path.join(process.cwd(), "public/media/ayush-agrawal.jpg"), "base64")
  return shareImage("Ayush Agrawal", "Software engineer. Full-stack products, backends and developer tools in Rust, Python and TypeScript.", "Open to work. Indore, remote, or relocating. ayushhh.me", `data:image/jpeg;base64,${photo}`)
}
