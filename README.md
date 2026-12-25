# Ayush Agrawal — portfolio

The portfolio of a full-stack software engineer: case studies with evidence, a one-page résumé, and a free résumé template.

Live: https://www.ayushhh.me

## Pages

- `/`: who I am, results, selected work, experience, and quick answers for recruiters
- `/work/<slug>`: one case study per project, with its limits
- `/resume`: the résumé as a page and a PDF
- `/resume-template`: the same layout as a free Word, LaTeX and PDF template
- `/play`: the earlier interactive version, with a voice agent that answers from `python/agent/knowledge.py`

## Run it

```bash
npm install
pip install -r python/requirements.txt   # only needed for the voice agent
cp .env.example .env                     # add an LLM key and a voice key
npm run dev
```

`/api/ask` starts the Python agent on demand during local development. On Vercel, `vercel.json` runs it as a separate FastAPI service and passes its URL in as `AGENT_URL`.

Set `NEXT_PUBLIC_SITE_URL` if the site is served from a domain other than the default. It is used for canonical URLs, the sitemap, and the share image.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/content/work.js` | Case studies, other projects, awards, and FAQ answers |
| `src/content/resume.json` | The résumé. The home page's experience and skills come from here too |
| `src/content/resume-template.json` | Placeholder text for the template |
| `src/components/site/Proof.jsx` | The evidence shown beside each project |
| `src/lib/site.js` | Name, email, links, and the `updated` date used by the sitemap |
| `src/app/(site)` | The main site |
| `src/app/(film)`, `src/components/film`, `src/content/reels.js` | The interactive version at `/play` |
| `python/agent/` | FastAPI voice agent |

## Updating the résumé

1. Edit `src/content/resume.json`, and `updated` in `src/lib/site.js`.
2. Run `npm run build && npm start`, then `node scripts/print_resume_pdf.mjs` to print both PDFs.
3. If you changed the template, run `python scripts/build_resume_docx.py` and edit the `.tex` file by hand.

## Adding a project

Add an entry to `work` in `src/content/work.js` and a figure with the same slug in `Proof.jsx`. The page, sitemap, share image and structured data follow from it. Keep caveats next to numbers. To add it to `/play` as well, add it to `reels.js`, `Figures.jsx`, and the agent's `knowledge.py` and `llm.py`.
