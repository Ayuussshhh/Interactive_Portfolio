// Prints /resume and /resume-template to PDF with a local Chrome.
//   npm run build && npm start      (in one terminal)
//   node scripts/print_resume_pdf.mjs [http://localhost:3000]
// Set CHROME if Chrome is not in the default Windows location.
import { execFileSync } from "node:child_process"
import { mkdtempSync, readFileSync, rmSync } from "node:fs"
import os from "node:os"
import path from "node:path"

const base = process.argv[2] || "http://localhost:3000"
const chrome = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe"
const profile = mkdtempSync(path.join(os.tmpdir(), "resume-pdf-"))

for (const [route, file] of [["/resume", "Ayush-Agrawal-Resume.pdf"], ["/resume-template", "software-engineer-resume-template.pdf"]]) {
  const target = path.resolve("public/resume", file)
  const status = (await fetch(base + route)).status
  if (status !== 200) throw new Error(`${route} answered ${status}`)
  execFileSync(chrome, ["--headless=new", `--user-data-dir=${profile}`, "--no-pdf-header-footer", `--print-to-pdf=${target}`, base + route], { stdio: "ignore", timeout: 40000 })
  const pages = readFileSync(target, "latin1").match(/\/Type\s*\/Page\b/g)?.length
  console.log(file, pages, "page(s)")
  if (pages !== 1) process.exitCode = 1 // The résumé must stay on one page. Shorten resume.json.
}
rmSync(profile, { recursive: true, force: true })
