# Ayush Agrawal — portfolio

An interactive portfolio. Each project is a "reel" with its own animated scene. A visitor can open the reels by hand, or speak to a voice agent that answers from a fixed record and opens the matching reel while it talks.

Live: https://interactiveportfolio-three.vercel.app

## What is on the page

- **Right now**: what is being built today: Hunch, Mandate, Lazur, and the R&D work at Express Solutions Lab.
- **Reels**: one scene per project, with highlights, stack, live and source links. Move with ← and →, and leave with Esc.
- **Index**: every public project in a readable grid, split into the work and early work.
- **Voice**: Speak or Write. A Python agent answers from `python/agent/knowledge.py` and cannot invent a client or a number.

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
| `src/content/reels.js` | Every project: copy, highlights, links, tint, and the "Right now" list. Numbers are assigned from the order. |
| `src/components/film/Figures.jsx` | The animated SVG scene for each reel |
| `src/components/film/Cinema.jsx` | Page layout, the Right now panel, the reel view, the folder box, and the index |
| `src/components/film/Ask.jsx` | Voice and text conversation, streaming audio |
| `src/components/film/Play.jsx` | Background ASCII field and the four agent cursors |
| `src/app/opengraph-image.js` | Generated social share image |
| `python/agent/` | FastAPI voice agent: the record, scene routing, LLM and TTS |

## Adding a project

1. Add an entry to `reels` in `src/content/reels.js`. Give it an `id`, a `kind`, and a `tint`.
2. Add a scene function, caption, and story beats for that `id` in `Figures.jsx`.
3. Add the facts to `RECORD` in `python/agent/knowledge.py`, and the `id` with its spoken names to `SCENES` and `_PROJECT_NAMES` in `python/agent/llm.py`. Also add it to `projectNames` in `reels.js`.
