export const profile = {
  name: "Ayush Agrawal",
  location: "Indore, Madhya Pradesh",
  availability: "Open to work. Indore, remote, on-site, or hybrid.",
  links: [
    { label: "GitHub", href: "https://github.com/Ayuussshhh" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ayush-agrawal-869940290" },
    { label: "Lazur", href: "https://lazur.app" },
    { label: "Express Solutions Lab", href: "https://expresssolutionslab.com" },
  ],
}

export const method = [
  {
    index: "01",
    title: "Start from the moment a person is stuck.",
    body: "I remembered a common table expression and could not remember the file. That became Atlas. SAP cut an error off halfway, so the person using it could not tell what had failed. That became a log. A five-line change can break a service three folders away, because code is a web and not a document. That became Syzygy.",
  },
  {
    index: "02",
    title: "Decide what is allowed to decide.",
    body: "In Syzygy the graph decides and the model only explains. If a proof is missing, the change is blocked and the path is drawn. In SchemaRisk, rules score a PostgreSQL migration before it runs, and they can suggest a safer rewrite. In PromptGuard, untrusted text is allowed, sanitized, quarantined, or blocked, and the decision is written down. A model that is allowed to guess is not a safety system.",
  },
  {
    index: "03",
    title: "Stop when a person can see the reason.",
    body: "Syzygy had to fit on one screen a person could read in a few seconds. Atlas returns the passage and the page, not a pile of filenames. The SAP log is a colour, a timestamp, and a name. If you cannot see why it stopped you, it is not finished.",
  },
]

export const scenes = [
  {
    id: "college",
    when: "2023",
    title: "The room",
    paragraphs: [
      "I started a bachelor’s in computer science at Chamelidevi Institute of Technology and Management, under RGPV. Before that, St Paul Higher Secondary, PCM, grade A+.",
      "The degree is the room I am still in. It is not the work.",
    ],
  },
  {
    id: "citronics",
    when: "The fest",
    title: "Citronics",
    paragraphs: [
      "The college fest site was the first thing I built that strangers had to rely on. Registrations, an HDFC payment, and a QR ticket once the payment was real. I built it with Bhavik Joshi and Kanchan Sharma. Professors Radheshyam Acholiya and Sumeet Kothari trusted us with it.",
      "The payment path was the hard part, and so was staying honest when a lot of students arrived at once. They did not care what the stack was called. They cared that the ticket existed.",
    ],
  },
  {
    id: "lab",
    when: "April 2025",
    title: "Express Solutions Lab",
    paragraphs: [
      "I joined as a research and development intern in Indore. I am still there, on a team of three or four, on client work. The client’s name stays confidential. The systems are SAP Business One, ERP workflows, and product work in Next.js and PostgreSQL.",
      "SAP showed a failed API call and cut the message off. I built a log a person could read: the operation, the colour of the outcome, the time, and who was using it. We then walked the payable, receivable, banking, and portal workflows. Thirty to forty bugs, including crashes, found and resolved. If the person using it cannot see the failure, the system is not finished.",
    ],
  },
  {
    id: "hackwave",
    when: "2025",
    title: "A council, then a correction",
    paragraphs: [
      "At Hackwave 2.0 our team won with AI Product Council. A small group of agents took a vague idea and turned it into a plan. Kanchan Sharma, Princy Badjatya, Akshat Jain, and Bhavik Joshi built it with me.",
      "The council could make a plan. It could not be the thing that decides. Syzygy, a year later, is that correction. The graph decides. The model only explains.",
    ],
  },
  {
    id: "atlas",
    when: "2026",
    title: "Search what you remember",
    paragraphs: [
      "I was in the middle of an SQL query and wanted a common table expression. I knew I had written it down. I did not know where. I opened folders until I found it. Code and books did the same thing.",
      "Atlas searches what I remember, not the filename. The result is the passage, the file, and the page. The index stays on the machine. I built it alone. Quickdrop came from the same irritation: a file should move between two Windows machines on the local network without a cloud account in the middle.",
    ],
  },
  {
    id: "schemarisk",
    when: "2026",
    title: "Score the migration first",
    paragraphs: [
      "A migration can drop a column, lock a table, or mean something different on PostgreSQL 10 than it does on 11. SchemaRisk parses the SQL, scores the risk, and runs rules that can suggest a safer rewrite. It is a Rust tool, published on crates.io. I built it largely alone.",
      "SchemaFlow was the screen around the same worry: propose, review, and approve a schema change like code, with the risk simulated. I am not developing it now. The part I kept is the score that happens before the migration runs.",
    ],
  },
  {
    id: "syzygy",
    when: "October 2026",
    title: "The graph decides",
    paragraphs: [
      "For Graph Hacks, Bhavik Joshi and I built Syzygy. A small change can break a service three steps away, because a codebase is a web. A reviewer that only reads the open file cannot see the web.",
      "We mapped services, functions, tests, and owners in FalkorDB. If one proof is missing, the change is blocked and the path is drawn. The model explains the path. It does not overrule it.",
    ],
  },
  {
    id: "now",
    when: "Now",
    title: "Still in the room",
    paragraphs: [
      "PromptGuard is in Phase 2 of the ET AI Hackathon, the Agentic Edition with Accenture. Untrusted text is allowed, sanitized, quarantined, or blocked, and the decision is written down.",
      "I am co-founding Lazur, an AI buddy, at lazur.app. I am also working on StudiousAI, a voice tutor whose failure is handing you the answer. The degree is still going. These are the decisions.",
    ],
  },
  {
    id: "reading",
    when: "Ongoing",
    title: "Working copies are not claims",
    paragraphs: [
      "Not everything on the GitHub account is mine. Twenty, Supabase, Coolify, Cal.com, and Paperclip are working copies. I keep them so I can run a serious system and see how it is put together.",
      "The work I want read as mine is the work on this page.",
    ],
  },
]

export const works = [
  {
    id: "syzygy",
    index: "01",
    name: "Syzygy",
    rule: "The graph decides. The AI only explains.",
    with: "With Bhavik Joshi · Graph Hacks 2026",
    stack: "FalkorDB, Python, FastAPI, OpenRouter",
    href: "https://github.com/Bhav-ikkk/GraphHacks",
    question: "Why does Syzygy exist?",
    paragraphs: [
      "A five-line change can take down production. Not from a typo. A service you have never opened depends on the function you touched. Code is a web, and a reviewer that only reads the open file cannot see the web.",
      "I built Syzygy with Bhavik Joshi for Graph Hacks 2026. The repo is mapped in FalkorDB: services, functions, tests, owners. On a change, the graph is walked. Who depends on this. Who owns what might break. Did the tests pass, or are those files only sitting in a folder. If one proof is missing, the change is blocked, and the path is drawn.",
      "The rule is the product. The graph decides. The AI only explains. The model, through OpenRouter, does not get to overrule a missing proof. We stripped the screen until a person could understand it in a few seconds.",
    ],
  },
  {
    id: "atlas",
    index: "02",
    name: "Atlas",
    rule: "Search the thing you remember, not the filename.",
    with: "Alone",
    stack: "Rust, Tauri, React, SQLite FTS5",
    href: "https://github.com/Keystones-Lab/Atlas",
    question: "Why did Atlas start?",
    paragraphs: [
      "I was writing SQL and wanted a common table expression. I knew I had written about it. I did not know which file. I opened folders until I found it. The same thing happened with a piece of code, and with a passage in a book.",
      "Atlas searches the thing you remember. Ask for bit manipulation and it can show the passage, the file, and the page. The index is local, SQLite with FTS5, so the notes stay on the machine. I do not have to remember database.sql or CSAPP.pdf before I am allowed to find the sentence.",
      "It is a desktop app. Rust, Tauri, React. I built it alone. It indexed about twenty thousand files in one run without freezing, across PDF, Word, PowerPoint, code, and markdown, and a search comes back in about a second. The window is closer to Spotlight than to a file explorer.",
    ],
  },
  {
    id: "schemarisk",
    index: "03",
    name: "SchemaRisk",
    rule: "Score the migration before it runs.",
    with: "Largely alone · published on crates.io",
    stack: "Rust, sqlparser, PostgreSQL",
    href: "https://github.com/Keystones-Lab/Schema-risk",
    question: "How does SchemaRisk treat a migration?",
    paragraphs: [
      "A migration can drop a column, lock a table, or mean one thing on PostgreSQL 10 and another on 11 and later. Catching that on a production database, at the wrong hour, is too late.",
      "SchemaRisk is a Rust command-line tool, with a library beside it, published on crates.io. It parses the SQL, scores the risk, and applies rules R01 through R09. The rules can suggest a safer rewrite. They know the version difference. I built it largely alone.",
      "SchemaFlow was the collaborative screen around the same worry. A Rust backend introspects a live Postgres database, tables, columns, foreign keys, indexes, and a Next.js screen lets people propose, review, and approve a change with the risk simulated. It ran on Vercel and Railway. I am not developing it now. The sharp part is the score that happens before the migration runs.",
    ],
  },
  {
    id: "promptguard",
    index: "04",
    name: "PromptGuard",
    rule: "Untrusted text does not reach the model unchecked.",
    with: "ET AI Hackathon, Agentic Edition · Phase 2",
    stack: "Python, FastAPI, Transformers, SQLite, Next.js",
    href: "https://github.com/Ayuussshhh/ETAI-hackathon",
    question: "What does PromptGuard refuse to do?",
    paragraphs: [
      "PromptGuard sits in front of a model. It takes untrusted PDF, REST, and JSON, looks for prompt injection, and then allows it, sanitizes it, quarantines it, or blocks it. Every decision is written to an audit trail.",
      "There are two detection layers. One is deterministic. One is a transformer. There is also a check on tools, so a model is not simply trusted to call whatever it likes. I built an evaluation suite, including an offline simulation.",
      "I built it for the ET AI Hackathon, Agentic Edition, with Accenture. It advanced to Phase 2, the build sprint.",
    ],
  },
]
