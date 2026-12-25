// Case studies. Each one has its own page at /work/<slug>.
// Every number here comes from the project's public README or the résumé. Keep the caveats next to the numbers.
export const work = [
  {
    slug: "hunch",
    title: "Hunch",
    kind: "Windows desktop app",
    year: "2026",
    role: "Sole developer",
    line: "Finds any file on your PC from a phrase you remember.",
    summary:
      "Hunch is a free, open-source Windows app that searches inside documents, photos and recordings by meaning, offline. I built it alone in Rust, Tauri and React.",
    seo: "How I built Hunch, an open-source offline Windows search app that fuses SQLite keyword search with EmbeddingGemma meaning search, in Rust and Tauri.",
    stack: ["Rust", "Tauri 2", "React", "TypeScript", "SQLite FTS5", "EmbeddingGemma 2", "ONNX Runtime"],
    links: [
      ["Website", "https://hunch.ayushhh.me"],
      ["Source", "https://github.com/Keystones-Lab/hunch"],
    ],
    problem: [
      "I knew I had written a SQL query down, and I did not know which file it was in. Windows search is good when you remember the file name. I only remembered what the file said.",
    ],
    decisions: [
      {
        title: "Run two searches, not one",
        text: "Meaning search finds “replace the worn washer” when you type “fix a leaking sink”. It is weak on exact strings such as INV-2291. So every query also runs a keyword search in SQLite FTS5, and Reciprocal Rank Fusion merges the two lists. A passage that both agree on comes first.",
      },
      {
        title: "Keep it useful before the model arrives",
        text: "The model is a download of about 990 MB. Keyword search works straight after install, and files are embedded later, once the model is there. A stopped download resumes and is checked against SHA-256 hashes.",
      },
      {
        title: "Keep everything on the machine",
        text: "The files are private, so there is no account, no cloud and no telemetry. The model runs inside the app through ONNX Runtime.",
      },
    ],
    results: [
      ["About 20,000", "files indexed in one run while the app stayed responsive"],
      ["About 1 second", "for a search to come back in that run"],
      ["0.99999", "cosine similarity between my ONNX text vectors and the original PyTorch model"],
    ],
    limits: "There is no packaged installer yet, so today you build it from source. It is Windows only. Files over 80 MB are skipped, and only the first 30 seconds of audio are searched.",
  },
  {
    slug: "schemarisk",
    title: "SchemaRisk",
    kind: "Rust CLI on crates.io",
    year: "2026",
    role: "Maintainer and main author",
    line: "Catches the database migration that would lock your table.",
    summary:
      "SchemaRisk is an open-source Rust CLI that reads PostgreSQL migrations, predicts locks and table rewrites, and suggests safer SQL on the pull request.",
    seo: "How SchemaRisk, a Rust CLI on crates.io, predicts PostgreSQL table locks and rewrites before a migration runs, checked against a real server.",
    stack: ["Rust", "PostgreSQL", "libpg_query", "GitHub Actions", "Docker"],
    links: [
      ["crates.io", "https://crates.io/crates/schema-risk"],
      ["Source", "https://github.com/Keystones-Lab/Schema-risk"],
    ],
    problem: [
      "CREATE INDEX finishes instantly on a laptop. On a large production table it blocks every write until the index is built. The SQL looks the same in review, so the danger is easy to miss.",
    ],
    decisions: [
      {
        title: "Parse with Postgres’s own parser",
        text: "SchemaRisk uses libpg_query, the parser from PostgreSQL itself, so it reads a migration the way the database will.",
      },
      {
        title: "Make the verdict depend on version and size",
        text: "Adding a column with a constant default rewrites the table before PostgreSQL 11 and is a metadata change after it. Row counts matter too, so you can pass them in or connect to a database.",
      },
      {
        title: "Measure the claims",
        text: "A script runs each statement on a real Postgres server inside a transaction that is rolled back, and records the lock it took and whether the table was rewritten. A Rust test then checks that the analyzer agrees.",
      },
    ],
    results: [
      ["54", "statements whose locks and rewrites were checked against a real server"],
      ["5 versions", "of PostgreSQL, 14 to 18, in the CI run of labelled migrations"],
      ["Published", "on crates.io, with pull request reports for GitHub and GitLab"],
    ],
    limits: "Without your schema or a database connection it cannot know a column’s current type, so it reports those type changes as medium risk. Without row counts it assumes an empty table.",
  },
  {
    slug: "promptguard",
    title: "PromptGuard",
    kind: "AI security",
    year: "2026",
    role: "ET AI Hackathon, Phase 2",
    line: "Stops a document from giving orders to your AI agent.",
    summary:
      "PromptGuard is a firewall between untrusted files and an AI agent. It screens the text, limits the agent’s tools, and keeps an audit trail.",
    seo: "PromptGuard is a prompt-injection firewall for AI agents. See how it was designed and how it scored on 92 test cases, including what it missed.",
    stack: ["Python", "FastAPI", "Transformers", "SQLite", "PyMuPDF", "Next.js"],
    links: [["Source", "https://github.com/Ayuussshhh/ETAI-hackathon"]],
    problem: [
      "An AI agent that reads a PDF can be told what to do by that PDF. The instruction can be white text on a white page, or hidden in base64. If the agent can send email, that is a data leak.",
    ],
    decisions: [
      {
        title: "Let fixed rules make the decision",
        text: "Thirty-six rules run on the original text, a cleaned-up version and decoded versions. A written policy then allows, sanitizes, quarantines or blocks the file. An optional model can raise the risk. It can never lower it.",
      },
      {
        title: "Assume detection will miss something",
        text: "Every tool call passes a second gate. Permissions come only from the user’s task, so a document cannot grant itself any.",
      },
      {
        title: "Test against the worst agent",
        text: "The evaluation uses a simulated agent that obeys any instruction it reads. That way the score measures the firewall and not a model’s good judgement.",
      },
    ],
    results: [
      ["0 of 55", "attacks reached their goal with PromptGuard on"],
      ["56.4%", "of the same attacks succeeded with no firewall"],
      ["82.3%", "of attacks detected on held-out cases, against 100% on the cases used to write the rules"],
    ],
    limits: "The test set is 92 cases I curated by hand and the agent is simulated, so this is evidence and not a guarantee. Three held-out attacks got past detection, and the tool gate stopped them. All three are listed in the README.",
  },
  {
    slug: "lazur",
    title: "Lazur",
    kind: "Voice AI app",
    year: "2026",
    role: "Windows app and voice backend, team project",
    line: "Hold a key, talk, and your computer answers.",
    summary:
      "Lazur is a voice assistant and dictation app, still in development. I build the Windows app in Rust and work on the real-time voice backend in Python.",
    seo: "My work on Lazur, a voice AI app in development: on-device speech recognition on Windows and a faster real-time voice backend in Python.",
    stack: ["Rust", "Tauri", "React", "Python", "FastAPI", "WebSockets", "Pipecat", "Parakeet TDT"],
    links: [["Website", "https://lazur.app"]],
    problem: [
      "Talking to a computer only feels natural if it answers quickly. Every step adds delay: hearing the words, thinking, and speaking back. If one step fails, the whole conversation goes silent.",
    ],
    decisions: [
      {
        title: "Do dictation on the device",
        text: "I moved speech recognition from Whisper to Parakeet TDT, which runs on the PC. I added streaming transcription and trimmed the silence, so dictation works offline.",
      },
      {
        title: "Work on the first spoken word",
        text: "People judge a voice app by how long the silence lasts before it speaks. I helped cut that wait on the FastAPI, WebSocket and Pipecat backend.",
      },
      {
        title: "Expect a speech engine to fail",
        text: "I added a fallback, so when one speech engine fails the call carries on and does not drop.",
      },
    ],
    results: [
      ["About 1 second", "cut from the time to the first spoken word"],
      ["Offline", "dictation on Windows, with speech recognised on the PC"],
      ["700+", "tests in the backend suite I help maintain"],
    ],
    limits: "Lazur is still in development. The code is private, so I can’t link to it, but I’m happy to talk through how it works. The public website describes the Mac version, and my work is on Windows and the backend.",
  },
  {
    slug: "mandate",
    title: "Mandate",
    kind: "Agent payments prototype",
    year: "2026",
    role: "Sole developer",
    line: "Lets an AI agent shop without letting it decide to pay.",
    summary:
      "Mandate checks an AI shopping agent’s cart against rules the owner wrote. A payment can only be made for the exact cart that was approved.",
    seo: "Mandate is a prototype that controls what AI agents can buy. A fixed policy approves the cart, and a changed cart cancels the payment.",
    stack: ["Python", "FastAPI", "LangGraph", "PostgreSQL", "Docker", "Next.js"],
    links: [["Source", "https://github.com/Ayuussshhh/Payment_agents"]],
    problem: [
      "Agents are good at finding products and bad at knowing when to stop. If the model also holds the payment tool, one bad guess spends real money.",
    ],
    decisions: [
      {
        title: "Never give the agent the payment tool",
        text: "The agent can research products and propose a cart. The payment provider is not in its list of tools, so there is nothing to talk it into.",
      },
      {
        title: "Refuse unclear rules",
        text: "An owner writes a rule in plain language and it compiles into a policy. If the rule is ambiguous, it cannot be activated.",
      },
      {
        title: "Tie the approval to one cart",
        text: "If anything in the cart changes after approval, the payment is voided with the reason intent_mismatch.",
      },
    ],
    results: [
      ["Voided", "is what happens to any payment whose cart changed after approval"],
      ["Tested", "contract, policy and approval logic, without needing a database"],
      ["Versioned", "catalog and agent changes, so an old decision can be explained"],
    ],
    limits: "This is a prototype. It has no real customers and has not moved real money. Commerce with the PayPal sandbox is the release in progress.",
  },
  {
    slug: "citronics",
    title: "Citronics",
    kind: "Event registration and payments",
    year: "2026",
    role: "Backend and payments, team of three",
    line: "Registered a college festival and took its payments.",
    summary:
      "Citronics is the registration and ticketing platform for my college festival. I built the registration backend and integrated HDFC payments.",
    seo: "Citronics handled an estimated 20,000 to 30,000 college festival registrations in its first year. I built the backend and the HDFC payments.",
    stack: ["Node.js", "Next.js", "React", "PostgreSQL", "HDFC payments", "CASL"],
    links: [
      ["Website", "https://www.cdgicitronics.in/"],
      ["Source", "https://github.com/Ayuussshhh/Citronics_2k26"],
    ],
    problem: [
      "A lot of students arrive at once, and some events cost money. It was the first thing I built that strangers had to rely on.",
    ],
    decisions: [
      {
        title: "No ticket without a real payment",
        text: "The QR ticket is issued only after the payment is confirmed.",
      },
      {
        title: "Give each organiser only their part",
        text: "Roles decide who can create events, see registrations and change a venue.",
      },
    ],
    results: [
      ["20,000–30,000", "registrations in the first year, estimated"],
      ["₹1.5–2 lakh", "in payments in the first year, estimated"],
      ["Three", "people built it: Bhavik Joshi, Kanchan Sharma and me"],
    ],
    limits: "The totals are our estimates, not audited figures.",
  },
  {
    slug: "syzygy",
    title: "Syzygy",
    kind: "Code change review",
    year: "2026",
    role: "Graph Hacks, team of two",
    line: "Shows what a small code change could break, three services away.",
    summary:
      "Syzygy maps services, tests and owners in a graph, then decides if a code change has enough evidence to go ahead. Built with Bhavik Joshi for Graph Hacks 2026.",
    seo: "Syzygy uses a FalkorDB graph to trace what a code change could break and holds it when evidence is missing. Built for Graph Hacks 2026.",
    stack: ["Python", "FastAPI", "FalkorDB", "MCP", "LLM APIs"],
    links: [["Source", "https://github.com/Bhav-ikkk/GraphHacks"]],
    problem: [
      "A five-line change can take down a service you have never opened. A review tool that only reads the diff cannot see that, and a language model tends to say the change looks fine.",
    ],
    decisions: [
      {
        title: "Ask the graph, not the model",
        text: "Services, functions, tests and owners live in FalkorDB. The verdict comes from walking the graph. The model explains the verdict and cannot overrule it.",
      },
      {
        title: "Say “not enough evidence”",
        text: "If the test run is missing or old, the answer is that there is not enough evidence. It does not guess.",
      },
    ],
    results: [
      ["6 of 6", "scenarios judged correctly with the full graph"],
      ["1 of 6", "judged correctly by a language model that only saw the diff"],
      ["2 of 6", "needed the graph: the risk was two or three steps away"],
    ],
    limits: "Six scenarios written by the team is a small test. It shows the idea works. It does not show how it would do on a large codebase.",
  },
]

export const workBySlug = (slug) => work.find((item) => item.slug === slug)

export const more = [
  { id: "drone", title: "Drone Builder", text: "Assemble a drone on screen, then simulate thrust, drag and wind.", stack: "TypeScript, Three.js, FastAPI", href: "https://github.com/Ayuussshhh/drone" },
  { id: "camera", title: "FaceTrace", text: "College attendance with face recognition and an audit log.", stack: "Next.js, PostgreSQL, MediaPipe", href: "https://github.com/Ayuussshhh/Camera" },
  { id: "schemaflow", title: "SchemaFlow", text: "Propose and review a database change the way you review code.", stack: "Next.js, Rust, PostgreSQL", href: "https://github.com/Ayuussshhh/newBase-UI" },
  { id: "studious", title: "StudiousAI", text: "A voice tutor that asks questions and won’t hand over the answer. In progress.", stack: "Python, speech APIs", href: "https://github.com/Ayuussshhh/studiousAI-working" },
  { id: "quickdrop", title: "QuickDrop", text: "File transfer between Windows PCs on one network. Early build.", stack: "Rust, Tauri, React", href: "https://github.com/Ayuussshhh/quickdrop" },
]

export const awards = [
  ["Winner, Hackwave 2.0", "AI Product Council, a multi-agent tool that turns a rough idea into a plan. Team of five."],
  ["Phase 2, ET AI Hackathon", "Agentic Edition, with Accenture. Advanced with PromptGuard."],
  ["Conference abstract, ICSEE", "Evolution and Digitalization of AI for Sustainability, presented at MANIT Bhopal."],
  ["Paper, IEI student chapter", "Augmented reality and the metaverse in education."],
]

export const faqs = [
  {
    q: "Who is Ayush Agrawal?",
    a: "Ayush Agrawal is a software engineer in Indore, India. He builds full-stack products, backends and developer tools, and spent 18 months on SAP and ERP software at Express Solutions Lab, one as an intern and the rest full-time.",
  },
  {
    q: "What roles is he looking for?",
    a: "Full-stack, backend, developer tools or applied AI engineering. He is available full-time now, remote or on-site, and is open to relocating.",
  },
  {
    q: "Is he still studying?",
    a: "Yes. He expects to finish a B.Tech in Computer Science and Engineering in May 2027, and he has worked in industry since April 2025.",
  },
  {
    q: "Which technologies does he use most?",
    a: "Python, TypeScript and Rust. On top of those: FastAPI, React, Next.js, Node.js, Tauri and PostgreSQL. For AI work: LangGraph, embeddings and retrieval, plus Pipecat and on-device speech recognition for voice.",
  },
  {
    q: "How does he learn something new?",
    a: "By building a small version and breaking it. To learn how PostgreSQL locks tables, he ran 54 statements against a real server and recorded what each one locked. That became SchemaRisk.",
  },
  {
    q: "What is the best project to look at first?",
    a: "For systems work, SchemaRisk or Hunch, both in Rust. For AI engineering, PromptGuard, which publishes its test results and its misses. For voice AI, Lazur. For a product with real users, Citronics.",
  },
  {
    q: "Can I copy this résumé layout?",
    a: "Yes. The same one-page layout is free to download for Word, Google Docs and LaTeX on the résumé template page.",
  },
]

export const roles = [
  {
    title: "Full-stack",
    text: "I take a feature from the database to the screen. At Express Solutions Lab I designed the data model for a project management product, then built its uploads, imports and messaging.",
    tools: "React, Next.js, Node.js, PostgreSQL",
    proof: ["Citronics: registration and payments", "/work/citronics"],
  },
  {
    title: "Backend",
    text: "I build the part that has to be right: payments, permissions, audit trails and the rules that say no.",
    tools: "Python, FastAPI, Node.js, PostgreSQL",
    proof: ["Mandate: control over agent payments", "/work/mandate"],
  },
  {
    title: "Developer tools",
    text: "I build tools that catch an expensive mistake before it ships, and put the answer where developers already work.",
    tools: "Rust, GitHub Actions, PostgreSQL",
    proof: ["SchemaRisk: migration safety", "/work/schemarisk"],
  },
  {
    title: "Voice and AI",
    text: "I work on real-time voice, on-device speech recognition, search by meaning, and the safety checks around AI agents.",
    tools: "Pipecat, WebSockets, LangGraph, embeddings",
    proof: ["Lazur: a voice AI app", "/work/lazur"],
  },
]

export const broken = [
  {
    title: "I made Postgres lock its own tables",
    text: "I wanted to know which migrations are dangerous. So I ran 54 statements on a real server, recorded the lock each one took, and rolled every one back.",
    learned: "The same SQL can be harmless on one version and rewrite the whole table on another.",
    href: "/work/schemarisk",
    name: "SchemaRisk",
  },
  {
    title: "I attacked my own AI agent",
    text: "I built an agent that obeys anything it reads, then fed it 55 attacks hidden in documents.",
    learned: "Detection always misses something. The limit on what the agent can do is what saves you.",
    href: "/work/promptguard",
    name: "PromptGuard",
  },
  {
    title: "I found where AI search fails",
    text: "Search by meaning felt like magic until I typed an exact invoice number and it missed.",
    learned: "Old keyword search is still better at exact strings. The fix was to run both and merge them.",
    href: "/work/hunch",
    name: "Hunch",
  },
]
