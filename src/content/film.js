export const chapters = [
  {
    id: "atlas",
    number: "01",
    project: "Atlas",
    year: "2026",
    stack: "Rust, Tauri, React, SQLite",
    credit: "Built alone",
    signal: "The missing sentence",
    summary: "Search the machine from a sentence you remember, not from a filename.",
    prompt: "Why did Atlas start, and what did Ayush refuse to assume?",
    href: "https://github.com/Keystones-Lab/Atlas",
    lenses: {
      situation: {
        title: "He remembered the sentence. Not the file.",
        body: "A common table expression was somewhere on his machine. Opening folders one by one was technically possible—and still the wrong interface.",
      },
      decision: {
        title: "Memory became the query.",
        body: "The filename is not the authority. Search starts from the fragment a person can recall and ends at the passage, file, and page.",
      },
      work: {
        title: "The index stays on the machine.",
        body: "Atlas searches PDF, Word, PowerPoint, code, and markdown locally. In one run it indexed about twenty thousand files without freezing.",
      },
      ayush: {
        title: "I build from the point where recall breaks.",
        body: "If I can describe the thing but cannot name its container, the software should meet me where my memory still works.",
      },
    },
    evidence: [
      { value: "~20k", label: "files in one run" },
      { value: "~1s", label: "search return" },
      { value: "LOCAL", label: "SQLite FTS5 index" },
    ],
  },
  {
    id: "lab",
    number: "02",
    project: "R&D log",
    year: "2025—now",
    stack: "SAP Business One, Next.js, PostgreSQL",
    credit: "Express Solutions Lab",
    signal: "The invisible failure",
    summary: "Keep the full reason when an SAP call fails, with the time and the person.",
    prompt: "What happened when SAP cut the error message off?",
    lenses: {
      situation: {
        title: "The system failed. The reason ended in an ellipsis.",
        body: "A person could see that an API call failed, but not enough of the message to understand what to do next.",
      },
      decision: {
        title: "A hidden failure is an unfinished system.",
        body: "The useful unit was not another alert. It was the operation, outcome colour, timestamp, user, and the complete reason in one place.",
      },
      work: {
        title: "The log turned failure into something inspectable.",
        body: "At Express Solutions Lab, the record now carries the context a person needs. The client remains confidential; the reasoning does not.",
      },
      ayush: {
        title: "I stop when the person can see why.",
        body: "A successful backend is not enough if the person operating it still has to guess what happened.",
      },
    },
    evidence: [
      { value: "30", label: "events per page" },
      { value: "TIME", label: "timestamp retained" },
      { value: "WHO", label: "user retained" },
    ],
  },
  {
    id: "syzygy",
    number: "03",
    project: "Syzygy",
    year: "2026",
    stack: "FalkorDB, Python, FastAPI",
    credit: "With Bhavik Joshi",
    signal: "The distant break",
    summary: "A graph blocks a change when the downstream proof is missing.",
    prompt: "Why does the graph decide in Syzygy?",
    href: "https://github.com/Bhav-ikkk/GraphHacks",
    lenses: {
      situation: {
        title: "Five lines changed. A service three steps away fell.",
        body: "A reviewer looking only at the open file cannot see the service, test, and owner hidden downstream.",
      },
      decision: {
        title: "The graph decides. The model explains.",
        body: "If proof is missing, the change is blocked and the dependency path is drawn. A fluent explanation cannot overrule a missing test.",
      },
      work: {
        title: "The codebase became a path a reviewer could inspect.",
        body: "Built with Bhavik Joshi for Graph Hacks. FalkorDB connects services, functions, tests, and owners before OpenRouter explains the verdict.",
      },
      ayush: {
        title: "I do not let confidence substitute for proof.",
        body: "The model can make a graph verdict understandable. It cannot make an unsafe change acceptable.",
      },
    },
    evidence: [
      { value: "GRAPH", label: "dependency authority" },
      { value: "PROOF", label: "tests must exist" },
      { value: "AI", label: "explanation only" },
    ],
  },
  {
    id: "schemarisk",
    number: "04",
    project: "SchemaRisk",
    year: "2026",
    stack: "Rust, sqlparser, PostgreSQL",
    credit: "Built largely alone",
    signal: "The unsafe assumption",
    summary: "Score a migration before it touches PostgreSQL.",
    prompt: "How does SchemaRisk judge a migration before it runs?",
    href: "https://github.com/Keystones-Lab/Schema-risk",
    lenses: {
      situation: {
        title: "The same SQL meant two different levels of risk.",
        body: "A PostgreSQL 10 table rewrite and a PostgreSQL 11 metadata change can begin with an identical-looking migration.",
      },
      decision: {
        title: "Score it before it touches the database.",
        body: "Version-aware rules classify the operation, expose the consequence, and may suggest a safer rewrite. A guess is never the fallback.",
      },
      work: {
        title: "Nine rules live in a Rust CLI and library.",
        body: "SchemaRisk is published on crates.io and was built largely alone. SchemaFlow later explored collaborative review around the same pre-migration score.",
      },
      ayush: {
        title: "I want danger to be visible while it is still reversible.",
        body: "Production is the wrong place to discover that a migration carries a lock, rewrite, or destructive assumption.",
      },
    },
    evidence: [
      { value: "R01–09", label: "deterministic rules" },
      { value: "PG10", label: "rewrite risk" },
      { value: "PG11+", label: "version-aware path" },
    ],
  },
  {
    id: "promptguard",
    number: "05",
    project: "PromptGuard",
    year: "2026",
    stack: "Python, FastAPI, Transformers",
    credit: "ET AI Hackathon · Phase 2",
    signal: "The untrusted instruction",
    summary: "Stop an untrusted instruction before it reaches the model.",
    prompt: "What does PromptGuard prevent from reaching the model?",
    href: "https://github.com/Ayuussshhh/ETAI-hackathon",
    lenses: {
      situation: {
        title: "Untrusted text was one step away from the model.",
        body: "A PDF, REST response, or JSON field can carry an instruction that was never meant to control the agent reading it.",
      },
      decision: {
        title: "Allow. Sanitize. Quarantine. Block.",
        body: "Deterministic checks and a transformer choose a bounded outcome. Every decision is written to an audit trail.",
      },
      work: {
        title: "The gate checks text and the tools behind it.",
        body: "PromptGuard reached Phase 2 of the ET AI Hackathon Agentic Edition with Accenture. The system also checks what a model is trying to call.",
      },
      ayush: {
        title: "I treat model input as a boundary, not a conversation.",
        body: "A model should not receive untrusted context merely because the context was formatted like text.",
      },
    },
    evidence: [
      { value: "4", label: "bounded outcomes" },
      { value: "AUDIT", label: "every verdict written" },
      { value: "TOOLS", label: "calls checked too" },
    ],
  },
]

export const connections = [
  {
    from: "atlas",
    to: "syzygy",
    label: "Find the context the open file cannot show.",
  },
  {
    from: "syzygy",
    to: "schemarisk",
    label: "Use proof before allowing a risky change.",
  },
  {
    from: "schemarisk",
    to: "promptguard",
    label: "Stop damage while the decision is reversible.",
  },
  {
    from: "promptguard",
    to: "atlas",
    label: "One retrieves trusted context. One refuses untrusted context.",
  },
]

export const supportingWork = [
  {
    name: "Citronics",
    note: "Registration, HDFC payment, and QR tickets for a college fest strangers relied on.",
    href: "https://github.com/Ayuussshhh/Citronics_2k26",
  },
  {
    name: "Quickdrop",
    note: "Local Windows file transfer without a cloud account between the machines.",
    href: "https://github.com/Ayuussshhh/quickdrop",
  },
  {
    name: "StudiousAI",
    note: "A speech tutor designed around not handing the learner the answer.",
    href: "https://github.com/Ayuussshhh/studiousAI-working",
  },
  {
    name: "Lazur",
    note: "Co-founding an AI buddy while the product is still being shaped.",
    href: "https://lazur.app",
  },
]

export const profile = {
  location: "Indore, India",
  role: "Software engineer",
  fit: "I build developer tools, backends, databases, and AI systems where a rule or a graph remains the authority.",
  bio: "I have been a research and development intern at Express Solutions Lab in Indore since April 2025, on SAP Business One, ERP workflows, and product work in Next.js and PostgreSQL. I started a computer science degree at CDGI, under RGPV, in 2023.",
  availability: "Open to work. Indore, remote, on-site, or hybrid.",
  education: "BE Computer Science · CDGI / RGPV · 2023—present",
  links: [
    { label: "GitHub", href: "https://github.com/Ayuussshhh" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ayush-agrawal-869940290" },
    { label: "Lab", href: "https://expresssolutionslab.com" },
    { label: "Lazur", href: "https://lazur.app" },
  ],
}

export const chapterById = (id) => chapters.find((chapter) => chapter.id === id)
