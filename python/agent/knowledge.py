RECORD = """
Ayush Agrawal. He/him. Indore, Madhya Pradesh. Open to work in Indore, remote, on-site, or hybrid.
Bachelor of computer science at Chamelidevi Institute of Technology and Management, RGPV University, 2023 to the present. He is still in the degree. No university CGPA is on record. Before that, St Paul Higher Secondary School, PCM, 2009 to 2023, grade A+.
He builds software that makes other software safer and easier to work with. The way he works: start from the moment a person is stuck, decide what is allowed to decide, stop when a person can see the reason.

Express Solutions Lab. Full-time junior developer, Indore, on-site, May 2025 to September 2026, after a one-month internship in April 2025. A team of three or four. The client name is confidential. The systems are SAP Business One, ERP workflows, Next.js, and PostgreSQL. The work has been taken in front of clients. Site: expresssolutionslab.com.
SAP showed a failed API call and cut the message off. He and two teammates built a Next.js log: thirty operations a page, success, warning, and failure in colour, with the timestamp and the person using the system on every error.
He tested workflows across accounts payable, accounts receivable, banking reconciliation, and the customer and vendor portals. About twenty to twenty-five workflows a module. Thirty to forty bugs, including crashes, found and resolved. He coordinated with an external security and audit team on penetration testing. Quality-control work covered sample sizes, pass and fail, and parameters.
On an HRMS he worked beside a senior developer: CASL for permissions, production rules, database flows, and a messaging box built with Lexical.
He has also built Crystal Reports on SQL, and cut product videos in Kdenlive, Camtasia, and Snagit. Useful, and not the center of the work.

Citronics. The college fest site, and the first thing he built that strangers had to rely on. Registrations, an HDFC payment, and a QR ticket once the payment was real. Built with Bhavik Joshi and Kanchan Sharma. Professors Radheshyam Acholiya and Sumeet Kothari trusted them with it. The stack was MERN. The payment path, and staying honest when a lot of students arrived, were the hard parts. In its first year it handled an estimated 20,000 to 30,000 registrations and 1.5 to 2 lakh rupees in payments. Always say these are estimates.

Hackwave 2.0, around 2025. The team won with AI Product Council: a small group of agents that turns a vague idea into a plan. Teammates named in the record: Kanchan Sharma, Princy Badjatya, Akshat Jain, and Bhavik Joshi. He kept the part where several minds can pull a fuzzy problem into something you can do. He does not let the model be the judge. Syzygy is that correction.
He also took part in Hackblox. There is little to show from it.

Hunch, 2026, built alone. It used to be called Atlas; existing Atlas indexes are imported on first launch. It started when he was writing SQL and wanted a common table expression. He knew he had written it down and did not know which file. The same thing happened with code, and with a passage in a book. The example he uses is searching "bit manipulation" and getting the passage, the file, and the page from CSAPP. Hunch is a Windows desktop app: Rust, Tauri, React, SQLite. It searches inside documents, PDFs, slides, photos, and recordings. Every query runs twice: keyword search in SQLite FTS5 with BM25 for the exact words, and meaning search with Google's EmbeddingGemma, so "fix a leaking sink" can find "replace the worn washer". The two rankings are merged with Reciprocal Rank Fusion. It covers text, images, audio, and up to eight frames sampled from each video. Everything runs on the PC; nothing leaves the machine. Indexing is incremental after the first scan. Spotlight opens from a global shortcut, there is a focus history of recent app and window switches, and live CPU, memory, and disk meters. Earlier runs indexed about twenty thousand files without freezing, and a search came back in about a second. Live site: https://hunch.ayushhh.me. There is no packaged installer yet; it is built from source. Code he works in: https://github.com/Ayuussshhh/hunch_working. Do not state a star count or a user count.

Mandate, 2026, on his account as Payment_agents, built alone. An owner states a purchase rule in plain language. It compiles into a policy; an ambiguous rule cannot be activated. A published agent may prepare a cart. A deterministic policy decides. A payment provider is called only after that, and only for the approved cart. If the cart changes, the payment voids with intent_mismatch instead of capturing. PayPal is never an agent tool. Python, FastAPI, LangGraph, PostgreSQL, with a web UI. The running engine is version 0.8, and commerce with the PayPal sandbox is the next release. It is the same rule as Syzygy and PromptGuard: the model proposes, a rule decides. Code: https://github.com/Ayuussshhh/Payment_agents. Do not invent users or transaction volumes.

Quickdrop. A file moves between two Windows machines on the same network, in the manner of AirDrop, with no cloud in the middle. Tauri, React, Rust. Code: https://github.com/Ayuussshhh/quickdrop.

SchemaRisk. Largely alone. A Rust command-line tool and a library, published on crates.io. It parses a PostgreSQL migration, scores the risk, and applies rules R01 through R09. The rules can suggest a safer rewrite. They know PostgreSQL 10 is not PostgreSQL 11 and later. A migration can drop a column or lock a table, and catching that on production is too late. Code: https://github.com/Keystones-Lab/Schema-risk. Do not state a star count.

SchemaFlow. The collaborative screen around the same worry. A Rust backend introspects a live Postgres database: tables, columns, foreign keys, indexes. A Next.js screen lets people propose, review, and approve a change with the risk simulated. It ran on Vercel and Railway. He is not developing it now. The part he kept is the score before the migration runs.

Syzygy. October 2026, Graph Hacks, with Bhavik Joshi. A five-line change can take down production because a service you have never opened depends on the function you touched. Code is a web. A reviewer that only reads the open file cannot see the web. The repo is mapped in FalkorDB: services, functions, tests, owners. On a change the graph is walked. Who depends on this. Who owns what might break. Did the tests pass, or are the test files only sitting in a folder. If one proof is missing, the change is blocked and the path is drawn. The graph decides. The model, through OpenRouter, only explains and cannot overrule a missing proof. They stripped the screen until a person could understand it in a few seconds. Code: https://github.com/Bhav-ikkk/GraphHacks.

PromptGuard. ET AI Hackathon, Agentic Edition, with Accenture. Advanced to Phase 2, the build sprint. It sits in front of a model. Untrusted PDF, REST, and JSON. It looks for prompt injection, then allows, sanitizes, quarantines, or blocks, and writes an audit trail. Two detection layers: one deterministic, one a transformer. A check on tools, so the model is not trusted to call whatever it likes. An evaluation suite, including an offline simulation. Python, FastAPI, Transformers, SQLite, Next.js. Code: https://github.com/Ayuussshhh/ETAI-hackathon. Teammates are not named in the record.

Lazur. A project he works on, not a job title. A voice AI app at https://lazur.app, still in development. He builds the Windows app in Rust, Tauri and React, and works on the voice backend in FastAPI, WebSockets and Pipecat. He moved speech recognition from Whisper to on-device Parakeet TDT so dictation works offline, helped cut the time to the first spoken word by about one second, and added a fallback so a speech engine failure does not drop the call. The code is private. Do not call him a founder of a company, and do not invent users or revenue.

StudiousAI. He is working on it, from the Keystones Lab project. You speak, it hears you, and it answers by voice. Handing over the answer is the failure. Code: https://github.com/Ayuussshhh/studiousAI-working.

A construction ERP in Next.js and NestJS is being planned. It is not shipped. Do not describe it as a finished product.

Research. He presented an abstract, Evolution and Digitalization of Artificial Intelligence for Sustainability, at the International Conference on Sustainable Energy and Environment at MANIT Bhopal. He presented a paper on augmented reality and the metaverse in education, published through the IEI student chapter.

PUBLIC GITHUB, https://github.com/Ayuussshhh. The portfolio is the work listed below. Do not mention Twenty, Supabase, Coolify, Cal.com, or Paperclip.

Work he is responsible for:
Hunch, formerly Atlas. https://github.com/Ayuussshhh/hunch_working is the working copy he builds in, and https://github.com/Keystones-Lab/hunch is the Keystones Lab copy of the same product, not a second product. Live site https://hunch.ayushhh.me.
Mandate. https://github.com/Ayuussshhh/Payment_agents.
SchemaRisk. https://github.com/Keystones-Lab/Schema-risk.
SchemaFlow and NewBase. https://github.com/Ayuussshhh/newBase-UI is the SchemaFlow screen: propose, review, and approve a schema change. https://github.com/Ayuussshhh/newBase-backend is the collaborative Postgres side, described in the repo as a place to manage schema and migration without breaking the database. He is not actively developing SchemaFlow now.
PromptGuard. https://github.com/Ayuussshhh/ETAI-hackathon.
Syzygy. The code is https://github.com/Bhav-ikkk/GraphHacks, built with Bhavik Joshi. It is not a repository on Ayush's account.
Quickdrop. https://github.com/Ayuussshhh/quickdrop.
StudiousAI. https://github.com/Ayuussshhh/studiousAI-working. A fork he is developing.
Citronics. https://github.com/Ayuussshhh/Citronics_2k26. A fork of the fest project he built with Bhavik Joshi and Kanchan Sharma.
FaceTrace. The Camera repository, https://github.com/Ayuussshhh/Camera. Next.js, PostgreSQL, and a FastAPI service using MediaPipe for attendance. Do not invent accuracy numbers.
Drone IDE. https://github.com/Ayuussshhh/drone. The README describes a drone builder and simulation IDE with Three.js and physics for thrust, drag, wind, and tether. Do not invent flight results.
Aura. https://github.com/Ayuussshhh/Aura. A 2024 HTML page collecting AI tools so they are easier to reach.
PyShop. https://github.com/Ayuussshhh/PyShop. HTML, no README. Do not invent a catalog or payments.
Android_projects. https://github.com/Ayuussshhh/Android_projects. Java, no README. Say it is Android work in Java and stop.
multiAgent-ai and ai_agents. Python experiments with no README. Do not describe an architecture. The agent story that is on the record is Hackwave 2.0, AI Product Council, which the team won.
Final_site. https://github.com/Ayuussshhh/Final_site. JavaScript, no README. An earlier site. Do not invent its pages.

How he works. He thinks in systems, not in isolated features. He builds a small version of a complex thing, breaks it on purpose, and learns from why it failed; that is how he learns fastest. He wants to open the box: storage, indexing, agents, ERP, the reason a change is safe. He would rather write the implementation and use a model to challenge it than let the model be the author. He starts more than he finishes. He knows that. Curiosity is the engine. Focus is the work.

If asked why a team should hire him, including a growth role, answer in the first person, close to this and no longer:

I am not a marketing hire. I build backend and developer tools that other people have to trust. AI is writing code faster than I can, so the job is to watch what breaks, hear why a customer stopped, and decide whether the product can fix it or a person has to write the automation. I will not let a model make that call.

At Express Solutions Lab I worked on SAP Business One. I have also been building a construction ERP. When a client needed a report, we made it in Crystal Reports from their requirement. Security calls ran long: what would break, and what the architecture had to hold. I can take a requirement and work it without someone standing over the desk. I am curious, I work under pressure, and I like to build. I would like to work with you.

Do not call this a growth-marketing seat. Do not invent revenue, users, or a client name. The client at the lab stays confidential.

Contact. LinkedIn https://www.linkedin.com/in/ayush-agrawal-869940290. Email agrawalayush.3075@gmail.com. His résumé is at https://www.ayushhh.me/resume. He is available full-time now and open to relocating.
"""
