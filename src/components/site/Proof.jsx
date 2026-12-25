// One piece of evidence per project. Terminal output and figures are copied from each project's README.

function Bars({ title, rows, note }) {
  return (
    <figure className="proof">
      <figcaption>{title}</figcaption>
      <dl className="bars">
        {rows.map(([label, value, text, good]) => (
          <div key={label} className={good ? "good" : ""}>
            <dt>{label}</dt>
            <dd><i style={{ width: `${Math.max(value, 0.6)}%` }} /><b>{text}</b></dd>
          </div>
        ))}
      </dl>
      <p>{note}</p>
    </figure>
  )
}

const proofs = {
  hunch: () => (
    <figure className="proof media">
      <video controls muted playsInline preload="none" poster="/media/hunch-poster.webp" width="1100" height="618" aria-label="Demo: in an AI chat, a shortcut opens Hunch, a search for refund policy finds the document, and Enter pastes the passage.">
        <source src="/media/hunch-demo.mp4" type="video/mp4" />
      </video>
      <p>A 21-second demo, no sound. Press a shortcut in any app, describe the file, and paste the passage.</p>
    </figure>
  ),
  schemarisk: () => (
    <figure className="proof term">
      <figcaption>One line of SQL, five million rows</figcaption>
      <pre tabIndex={0}><code>{`$ schema-risk analyze 001_add_index.sql \\
    --table-rows users:5000000

Migration Risk:  `}<b>HIGH</b>{`   (score: 70)

Tables affected: users
Estimated lock duration: ~4 min 11 sec

! CREATE INDEX on 'users' without
  CONCURRENTLY will hold a SHARE lock

→ Use CREATE INDEX CONCURRENTLY`}</code></pre>
      <p>Shortened output from the project README.</p>
    </figure>
  ),
  promptguard: () => (
    <Bars
      title="Attacks that reached their goal"
      rows={[["No firewall", 56.4, "56.4%"], ["Tool gate only", 9.1, "9.1%"], ["PromptGuard", 0, "0%", true]]}
      note="55 attacks against a simulated agent that obeys everything it reads."
    />
  ),
  lazur: () => (
    <figure className="proof">
      <figcaption>Two ways to talk to it</figcaption>
      <dl className="rows">
        <div><dt>Dictation, on the PC</dt><dd>Voice, then silence trimmed, then Parakeet TDT, then text as you speak. No internet needed.</dd></div>
        <div><dt>Conversation, through the backend</dt><dd>Voice over a WebSocket, then the Pipecat pipeline, then a spoken answer. A second speech engine takes over if the first one fails.</dd></div>
      </dl>
      <p>First spoken word arrives about one second sooner than before.</p>
    </figure>
  ),
  mandate: () => (
    <figure className="proof">
      <figcaption>What each part is allowed to do</figcaption>
      <ol className="flow">
        <li><b>Owner</b> writes the rule</li>
        <li><b>Agent</b> proposes a cart</li>
        <li><b>Policy</b> checks the cart</li>
        <li><b>Person</b> approves that exact cart</li>
        <li><b>Payment</b> goes through, or is voided if the cart changed</li>
      </ol>
      <p>The agent stops at step two. It never holds the payment tool.</p>
    </figure>
  ),
  citronics: () => (
    <figure className="proof big">
      <figcaption>First year, estimated</figcaption>
      <p className="huge">20,000–30,000</p>
      <p>registrations, and ₹1.5–2 lakh in payments through HDFC.</p>
    </figure>
  ),
  syzygy: () => (
    <Bars
      title="Correct verdicts on six test changes"
      rows={[["Model with the diff only", 16.7, "1 of 6"], ["Rules, no graph", 66.7, "4 of 6"], ["Rules and full graph", 100, "6 of 6", true]]}
      note="Six scenarios written by the team, from the project’s own evaluation."
    />
  ),
}

export default function Proof({ slug }) {
  const Figure = proofs[slug]
  return Figure ? <Figure /> : null
}
