"use client"

import { useEffect, useState } from "react"

const scenes = {
  hunch: Hunch,
  mandate: Mandate,
  lab: Lab,
  syzygy: Syzygy,
  schemarisk: SchemaRisk,
  schemaflow: SchemaFlow,
  promptguard: PromptGuard,
  quickdrop: Quickdrop,
  studious: Studious,
  citronics: Citronics,
  camera: FaceTrace,
  drone: Drone,
  lazur: Lazur,
  aura: Aura,
  pyshop: PyShop,
  android: Android,
  agents: Agents,
  site: FinalSite,
}

const captions = {
  hunch: "Hunch runs one phrase as a keyword search and a meaning search, fuses the two, and opens the passage on this machine.",
  mandate: "An owner rule becomes a policy. An agent proposes a cart, the policy decides, and only the approved cart is paid.",
  lab: "An SAP screen and a laptop log stay tied together: the failure, the reason, and the retry.",
  syzygy: "Notes for the service, the function, the test, and the owner. A pull request stops when the test is missing.",
  schemarisk: "One SQL statement leaves a small database and gets two verdicts in the terminal, one per Postgres version.",
  schemaflow: "Postgres, MySQL, and AWS meet a cloud, then a canvas where a table can move and the change shows back.",
  promptguard: "Untrusted text is read, then allowed, sanitized, quarantined, or blocked.",
  quickdrop: "A file is dropped on one laptop and arrives on the other, still in the room.",
  studious: "The question is heard. The answer stays closed.",
  citronics: "A fest page, a payment, then a ticket.",
  camera: "A face check writes a row and an audit.",
  drone: "A drone frame, with thrust, drag, and wind marked on it.",
  lazur: "Agents move and talk. The app is still in development.",
  aura: "A shelf of AI tools. One starts. The repositories sit underneath.",
  pyshop: "A study shop: a person, a few groceries, a Django till. Not a finished store.",
  android: "A laptop API, a phone, and agents on the same line. The apps are not named in the README.",
  agents: "Agents gather into one early experiment. The repositories publish no design.",
  site: "An earlier page, still being laid out. The repository has no README.",
}

const stories = {
  hunch: ["Files on this machine", "Two searches run", "The passage opens"],
  mandate: ["The owner sets a rule", "An agent proposes a cart", "The policy decides the payment"],
  lab: ["The SAP call fails", "The reason crosses", "The log keeps it"],
  syzygy: ["The notes are written", "The pull request opens", "The missing test blocks it"],
  schemarisk: ["The SQL leaves the database", "Postgres 10 calls it a rewrite", "Postgres 11 calls it metadata"],
  schemaflow: ["Three systems", "They meet the cloud", "A table moves, and they show it"],
  promptguard: ["Untrusted text arrives", "The check runs", "A verdict is written"],
  quickdrop: ["Drop the file", "It crosses the room", "The other laptop has it"],
  studious: ["The question is spoken", "The tutor hears it", "The answer stays shut"],
  citronics: ["Click register", "The payment clears", "The ticket is printed"],
  camera: ["The face is checked", "The row is written", "The audit is kept"],
  drone: ["The frame is built", "The rotors spin", "Thrust, drag, and wind"],
  lazur: ["Agents arrive", "They talk", "Still in development"],
  aura: ["The tools are shelved", "One starts", "The repository opens"],
  pyshop: ["The shelf", "He takes an item", "The Django till records it"],
  android: ["The laptop offers an API", "The phone joins", "Agents connect"],
  agents: ["Agents are apart", "They gather", "One experiment"],
  site: ["An empty frame", "The blocks land", "An earlier page"],
}

export function Illustration({ id }) {
  const Scene = scenes[id] || FinalSite
  const steps = stories[id] || stories.site
  const beat = useBeat(steps.length, id)
  return (
    <svg className="figure" viewBox="0 0 800 400" role="img" aria-label={captions[id] || captions.site}>
      <rect className="room-wall" x="0" y="0" width="800" height="400" />
      <ellipse className="lamp" cx="400" cy="150" rx="240" ry="80" />
      <path className="desk-top" d="M28 228 L772 228 L688 300 L112 300 Z" />
      <path className="desk-front" d="M112 300 L688 300 L668 332 L132 332 Z" />
      <Scene beat={beat} />
      <Story steps={steps} beat={beat} />
    </svg>
  )
}

function useBeat(count, id) {
  const [beat, setBeat] = useState(0)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return undefined
    const timer = window.setInterval(() => setBeat((value) => (value + 1) % count), 1900)
    return () => window.clearInterval(timer)
  }, [count, id])
  return beat % count
}

function Story({ steps, beat }) {
  return (
    <g className="story">
      {steps.map((step, index) => (
        <circle key={step} cx={24 + index * 18} cy={16} r={index === beat ? 5 : 3} className={index === beat ? "now" : ""} />
      ))}
      <text className="storyline" x={28 + steps.length * 18} y={21}>{steps[beat]}</text>
    </g>
  )
}

function lit(beat, from) {
  return { opacity: beat >= from ? 1 : 0.12 }
}

function Hunch({ beat }) {
  return (
    <g>
      <g style={lit(beat, 0)}>
        <Doc x={28} y={44} title="repairs.pdf" />
        <Doc x={92} y={84} title="notes.md" delay="-0.8s" />
        <Doc x={36} y={150} title="deck.pptx" delay="-1.6s" />
        <Doc x={112} y={176} title="memo.wav" delay="-2.4s" />
      </g>
      <Laptop x={250} y={24} w={510} h={344} title="Hunch · Spotlight">
        <rect className="searchbox" x="16" y="14" width="454" height="38" rx="8" />
        <text className="type" x="30" y="38">{beat >= 1 ? "fix a leaking sink" : ""}</text>
        {beat === 0 && <rect className="caret" x="30" y="23" width="2" height="20" />}
        <g style={lit(beat, 1)}>
          <rect className="lane" x="16" y="64" width="220" height="40" rx="6" />
          <text className="cap" x="28" y="80">keyword · fts5</text>
          <text className="quiet" x="28" y="96">the exact words</text>
          <rect className="lane" x="250" y="64" width="220" height="40" rx="6" />
          <text className="cap" x="262" y="80">meaning · embeddinggemma</text>
          <text className="quiet" x="262" y="96">what it means</text>
        </g>
        <g style={lit(beat, 2)}>
          <rect className="hit" x="16" y="118" width="454" height="96" rx="8" />
          <text className="type strong" x="32" y="152">“… replace the worn washer …”</text>
          <text className="quiet" x="32" y="180">repairs.pdf · page 4 · both searches agree</text>
          <text className="quiet" x="32" y="200">fused rank 1</text>
        </g>
        <text className="quiet" x="16" y="248">not the filename. the passage. nothing leaves the machine.</text>
      </Laptop>
    </g>
  )
}

function Mandate({ beat }) {
  return (
    <g>
      <Note x={24} y={52} w={190} h={92} kicker="owner rule" body="supplies under ₹5,000" />
      <Frame x={24} y={176} w={190} h={150} title="agent">
        <text className="type" x="8" y="22" style={lit(beat, 1)}>proposes a cart</text>
        <g style={lit(beat, 1)}>
          <rect className="row" x="8" y="34" width="150" height="24" rx="4" />
          <text className="quiet" x="16" y="51">3 items · ₹4,200</text>
        </g>
      </Frame>
      <g style={lit(beat, 1)}>
        <path className="wire" d="M214 98 H270" />
        <path className="wire" d="M214 250 H270" />
      </g>
      <Frame x={270} y={60} w={250} h={270} title="policy · deterministic">
        <text className="type" x="12" y="30">evaluate the cart</text>
        <g style={lit(beat, 2)}>
          <rect className="row ok" x="12" y="46" width="200" height="32" rx="4" />
          <text className="type" x="24" y="67">approved · signed</text>
          <rect className="row bad" x="12" y="90" width="200" height="32" rx="4" />
          <text className="type" x="24" y="111">cart changed · void</text>
          <text className="quiet" x="12" y="160">the model does not decide</text>
        </g>
      </Frame>
      <path className="wire" d="M520 196 H560" style={lit(beat, 2)} />
      <circle className="packet" cx="520" cy="196" r="5" style={lit(beat, 2)} />
      <Frame x={560} y={96} w={210} h={200} title="payment">
        <g style={lit(beat, 2)}>
          <text className="type" x="12" y="34">authorize</text>
          <text className="type" x="12" y="60">capture</text>
          <text className="quiet" x="12" y="104">only the approved cart</text>
          <text className="quiet" x="12" y="124">never an agent tool</text>
        </g>
      </Frame>
    </g>
  )
}

function Lab({ beat }) {
  return (
    <g>
      <Frame x={16} y={24} w={360} h={360} title="SAP Business One">
        <text className="quiet" x="8" y="16">finance</text>
        <rect className="row bad" x="8" y="26" width="250" height="22" rx="4" />
        <text className="type" x="16" y="42">call failed · reason kept</text>
        <rect className="row" x="8" y="54" width="250" height="22" rx="4" />
        <text className="type" x="16" y="70">time · person · object</text>
        <text className="quiet" x="8" y="104">objects</text>
        <g style={lit(beat, 2)}>
          <rect className="row ok" x="8" y="114" width="310" height="28" rx="4" />
          <text className="type" x="16" y="133">retry ok</text>
        </g>
      </Frame>
      <path className="wire" d="M376 190 H430" style={lit(beat, 1)} />
      <circle className="packet" cx={beat >= 1 ? 410 : 376} cy="190" r="6" />
      <Laptop x={430} y={36} w={350} h={330} title="R&D log">
        <text className="quiet" x="12" y="22">dashboard</text>
        <g style={lit(beat, 1)}>
          <rect className="row bad" x="12" y="36" width="300" height="32" rx="4" />
          <text className="type" x="22" y="57">error · the cut-off reason</text>
        </g>
        <g style={lit(beat, 2)}>
          <rect className="row ok" x="12" y="78" width="300" height="32" rx="4" />
          <text className="type" x="22" y="99">success · who was there</text>
          <rect className="row" x="12" y="120" width="300" height="32" rx="4" />
          <text className="type" x="22" y="141">log · the whole call</text>
        </g>
        <text className="quiet" x="12" y="190">the client stays unnamed</text>
      </Laptop>
    </g>
  )
}

function Syzygy({ beat }) {
  return (
    <g>
      <Note x={36} y={48} w={168} h={78} kicker="service" body="starts here" />
      <Note x={36} y={168} w={168} h={78} kicker="function" body="what it touches" />
      <Note x={210} y={108} w={160} h={86} kicker="test" body="proof missing" warn />
      <Note x={210} y={230} w={150} h={72} kicker="owner" body="who answers" />
      <g style={lit(beat, 1)}>
        <path className="wire" d="M204 90 H250" />
        <path className="wire" d="M204 200 H250" />
        <path className="wire" d="M370 150 H460" />
      </g>
      <Frame x={460} y={48} w={310} h={300} title="GitHub · pull request">
        <text className="type" x="16" y="36" style={lit(beat, 1)}>open a change</text>
        <g style={lit(beat, 2)}>
          <rect className="row bad" x="16" y="56" width="260" height="44" rx="4" />
          <text className="type" x="28" y="83">blocked · proof missing</text>
          <text className="quiet" x="16" y="130">the model may explain.</text>
          <text className="quiet" x="16" y="154">it cannot merge.</text>
        </g>
      </Frame>
    </g>
  )
}

function SchemaRisk({ beat }) {
  return (
    <g>
      <Database x={70} y={120} label="postgres" />
      <path className="wire" d="M150 190 H250" />
      <circle className="packet" cx="150" cy="190" r="5" />
      <Frame x={250} y={48} w={450} h={280} title="schema-risk · cli">
        <text className="type" x="16" y="28">$ schema-risk check migration.sql</text>
        <rect className="glass-line" x="16" y="48" width="400" height="36" rx="4" />
        <text className="type" x="28" y="71">ALTER TABLE … the same SQL</text>
        <g style={lit(beat, 1)}>
          <rect className="row bad" x="16" y="104" width="400" height="36" rx="4" />
          <text className="type" x="28" y="127">postgres 10 · rewrite</text>
        </g>
        <g style={lit(beat, 2)}>
          <rect className="row ok" x="16" y="152" width="400" height="36" rx="4" />
          <text className="type" x="28" y="175">postgres 11 · metadata</text>
        </g>
        <text className="quiet" x="16" y="214">the version decides. the model does not.</text>
      </Frame>
    </g>
  )
}

function SchemaFlow({ beat }) {
  return (
    <g>
      <text className="tiny" x="80" y="36">Postgres</text>
      <text className="tiny" x="250" y="36">MySQL</text>
      <text className="tiny" x="420" y="36">AWS</text>
      <g style={lit(beat, 1)}>
        <path className="wire" d="M110 46 L300 96" />
        <path className="wire" d="M280 46 L340 96" />
        <path className="wire" d="M450 46 L380 96" />
        <Cloud x={300} y={88} />
      </g>
      <path className="wire" d="M370 150 V176" />
      <Frame x={70} y={176} w={620} h={210} title="canvas · drag a table">
        <rect className="grid" x="16" y="16" width="570" height="150" rx="6" />
        <g className="table">
          <rect x="40" y="40" width="120" height="64" rx="6" />
          <text className="type" x="52" y="66">orders</text>
          <text className="quiet" x="52" y="86">id · user</text>
        </g>
        <g className="table" style={{ transform: beat >= 2 ? "translate(70px, 16px)" : "none", transition: "transform 0.7s ease" }}>
          <rect x="220" y="48" width="130" height="64" rx="6" />
          <text className="type" x="232" y="74">payments</text>
          <text className="quiet" x="232" y="94">id · order</text>
        </g>
        <text className="quiet" x="400" y="78">the move shows</text>
        <text className="quiet" x="400" y="98">back on the systems</text>
      </Frame>
    </g>
  )
}

function PromptGuard() {
  return (
    <g>
      <Frame x={28} y={70} w={250} h={220} title="untrusted text">
        <text className="type" x="16" y="40">a file arrives</text>
        <text className="quiet" x="16" y="68">and a tool call</text>
        <rect className="scan" x="16" y="96" width="200" height="12" rx="2" />
      </Frame>
      <path className="wire" d="M278 180 H340" />
      <circle className="packet" cx="278" cy="180" r="5" />
      <g className="verdicts">
        <Verdict y={48} label="allow" />
        <Verdict y={118} label="sanitize" />
        <Verdict y={188} label="quarantine" hot />
        <Verdict y={258} label="block" />
      </g>
      <text className="quiet" x="360" y="340">every verdict is written down</text>
    </g>
  )
}

function Quickdrop({ beat }) {
  const carry = [0, 200, 410][beat] || 0
  return (
    <g>
      <Laptop x={16} y={44} w={340} h={330} title="this machine">
        <rect className="dropzone" x="24" y="28" width="260" height="190" rx="10" />
        <text className="quiet" x="100" y="130">drop a file</text>
      </Laptop>
      <Laptop x={444} y={44} w={340} h={330} title="the other one">
        <rect className="slot" x="28" y="40" width="250" height="170" rx="10" />
        <text className="quiet" x="104" y="132">it arrives</text>
      </Laptop>
      <g style={{ transform: `translate(${carry}px, ${beat === 1 ? -30 : 6}px)`, transition: "transform 0.8s ease" }}>
        <rect className="paper" x="140" y="168" width="58" height="72" rx="4" />
        <text className="ink" x="154" y="210">file</text>
      </g>
    </g>
  )
}

function Studious() {
  return (
    <g>
      <Laptop x={180} y={40} w={400} h={280} title="Studious">
        <text className="quiet" x="16" y="24">heard</text>
        <rect className="bar" x="16" y="40" width="18" height="36" rx="4" />
        <rect className="bar d2" x="42" y="28" width="18" height="48" rx="4" />
        <rect className="bar d3" x="68" y="44" width="18" height="32" rx="4" />
        <rect className="bar d4" x="94" y="22" width="18" height="54" rx="4" />
        <text className="type" x="130" y="58">why does this fail?</text>
        <rect className="locked" x="16" y="110" width="330" height="80" rx="8" />
        <text className="type" x="32" y="146">the answer stays shut</text>
        <text className="quiet" x="32" y="168">understanding is the point</text>
      </Laptop>
    </g>
  )
}

function Citronics({ beat }) {
  return (
    <g>
      <Frame x={20} y={36} w={230} h={340} title="fest site">
        <text className="type" x="16" y="36">Citronics</text>
        <text className="quiet" x="16" y="60">college fest</text>
        <rect className={beat === 0 ? "click" : "row"} x="16" y="100" width="170" height="44" rx="8" />
        <text className={beat === 0 ? "ink" : "type"} x="48" y="128">Register</text>
        {beat === 0 && <polygon className="pointer" points="150,150 168,162 156,164 160,178" />}
      </Frame>
      <path className="wire" d="M250 190 H275" style={lit(beat, 1)} />
      <Frame x={275} y={36} w={230} h={340} title="payment">
        <text className="quiet" x="16" y="36">HDFC</text>
        <g style={lit(beat, 1)}>
          <rect className="row ok" x="16" y="64" width="180" height="40" rx="4" />
          <text className="type" x="28" y="90">{beat >= 1 ? "paid" : ""}</text>
        </g>
      </Frame>
      <path className="wire" d="M505 190 H530" style={lit(beat, 2)} />
      <Frame x={530} y={36} w={240} h={340} title="ticket">
        <g style={lit(beat, 2)}>
        <rect className="ticket" x="24" y="36" width="170" height="180" rx="8" />
        <text className="ink" x="48" y="72">ADMIT</text>
        <g className="qr">
          {[0, 1, 2, 3].map((row) => [0, 1, 2, 3].map((col) => (
            <rect key={`${row}-${col}`} x={48 + col * 16} y={96 + row * 16} width="10" height="10" />
          )))}
        </g>
        </g>
      </Frame>
    </g>
  )
}

function FaceTrace() {
  return (
    <g>
      <Frame x={30} y={50} w={240} h={260} title="camera">
        <rect className="finder" x="30" y="24" width="150" height="160" rx="8" />
        <ellipse className="face" cx="105" cy="100" rx="36" ry="46" />
        <text className="quiet" x="48" y="214">a face check</text>
      </Frame>
      <path className="wire" d="M270 180 H330" />
      <circle className="packet" cx="270" cy="180" r="5" />
      <Frame x={330} y={50} w={390} h={260} title="record">
        <text className="quiet" x="16" y="24">postgres</text>
        <rect className="row" x="16" y="40" width="330" height="28" rx="4" />
        <text className="type" x="28" y="59">class · student · present</text>
        <rect className="row ok" x="16" y="80" width="330" height="28" rx="4" />
        <text className="type" x="28" y="99">audit · who · when</text>
        <text className="quiet" x="16" y="150">the check and the record stay together</text>
      </Frame>
    </g>
  )
}

function Drone() {
  return (
    <g>
      <ellipse className="shadow" cx="380" cy="330" rx="90" ry="16" />
      <g className="airframe">
        <line className="arm" x1="380" y1="190" x2="270" y2="120" />
        <line className="arm" x1="380" y1="190" x2="490" y2="120" />
        <line className="arm" x1="380" y1="190" x2="270" y2="260" />
        <line className="arm" x1="380" y1="190" x2="490" y2="260" />
        <Rotor x={270} y={120} />
        <Rotor x={490} y={120} />
        <Rotor x={270} y={260} />
        <Rotor x={490} y={260} />
        <rect className="body" x="348" y="168" width="64" height="44" rx="10" />
      </g>
      <Callout x={250} y={88} text="thrust" />
      <Callout x={500} y={88} text="drag" />
      <Callout x={210} y={280} text="frame" />
      <Callout x={510} y={280} text="wind" />
    </g>
  )
}

function Lazur() {
  return (
    <g>
      <ellipse className="veil" cx="380" cy="190" rx="220" ry="120" />
      <text className="quiet center" x="380" y="188" textAnchor="middle">in development</text>
      <Agent radius={150} delay="0s" duration="9s" />
      <Agent radius={108} delay="-2s" duration="7s" />
      <Agent radius={64} delay="-3.4s" duration="11s" />
      <path className="wire talk" d="M300 160 Q380 120 460 168" />
      <path className="wire talk slow" d="M320 230 Q380 260 450 214" />
    </g>
  )
}

function Aura() {
  return (
    <g>
      <Card x={80} y={150} title="tool" />
      <Card x={150} y={120} title="tool" />
      <Card x={220} y={90} title="start" lift />
      <Frame x={400} y={60} w={300} h={250} title="repositories">
        <rect className="row" x="16" y="20" width="240" height="28" rx="4" />
        <text className="type" x="28" y="39">cache · account</text>
        <rect className="row" x="16" y="58" width="240" height="28" rx="4" />
        <text className="type" x="28" y="77">open the repo</text>
        <rect className="row ok" x="16" y="96" width="240" height="28" rx="4" />
        <text className="type" x="28" y="115">agents, collected</text>
        <text className="quiet" x="16" y="170">a shelf, so the tools are easier to reach</text>
      </Frame>
    </g>
  )
}

function PyShop() {
  return (
    <g>
      <rect className="shelf" x="40" y="80" width="220" height="200" rx="8" />
      <Item x={70} y={110} label="apple" />
      <Item x={140} y={110} label="bread" />
      <Item x={70} y={180} label="milk" />
      <g className="shopper">
        <circle cx="340" cy="150" r="18" />
        <path d="M340 170 v50 M320 196 h40 M328 220 l-16 40 M352 220 l16 40" />
      </g>
      <g className="basket-move">
        <Item x={300} y={200} label="" />
      </g>
      <Frame x={460} y={70} w={250} h={230} title="Django till">
        <text className="type" x="16" y="36">basket</text>
        <rect className="row" x="16" y="52" width="190" height="26" rx="4" />
        <text className="type" x="28" y="70">one item</text>
        <text className="quiet" x="16" y="120">a Python study.</text>
        <text className="quiet" x="16" y="142">not a finished store.</text>
      </Frame>
    </g>
  )
}

function Android() {
  return (
    <g>
      <Laptop x={20} y={70} w={280} h={210} title="laptop · API">
        <text className="type" x="16" y="36">GET /v1</text>
        <rect className="row" x="16" y="52" width="210" height="24" rx="4" />
        <text className="quiet" x="28" y="69">the contract</text>
      </Laptop>
      <g className="phone">
        <rect x="340" y="60" width="110" height="210" rx="16" />
        <rect className="glass" x="352" y="84" width="86" height="150" rx="6" />
        <text className="quiet" x="366" y="160">phone</text>
      </g>
      <path className="wire" d="M300 170 H340" />
      <path className="wire" d="M450 120 H520" />
      <path className="wire" d="M450 210 H520" />
      <g className="agent-mark" transform="translate(540 90)">
        <polygon points="0,4 0,28 26,16" />
        <text className="quiet" x="32" y="20">agent</text>
      </g>
      <g className="agent-mark delay" transform="translate(540 190)">
        <polygon points="0,4 0,28 26,16" />
        <text className="quiet" x="32" y="20">agent</text>
      </g>
      <text className="quiet" x="40" y="40">Java · the README names no app</text>
    </g>
  )
}

function Agents() {
  return (
    <g>
      <g className="gather a"><polygon points="0,0 0,16 18,8" /></g>
      <g className="gather b"><polygon points="0,0 0,16 18,8" /></g>
      <g className="gather c"><polygon points="0,0 0,16 18,8" /></g>
      <Frame x={250} y={70} w={280} h={220} title="experiment">
        <text className="type" x="20" y="48">agents arrive</text>
        <text className="type" x="20" y="78">and convert here</text>
        <text className="quiet" x="20" y="120">no published design</text>
        <text className="quiet" x="20" y="146">Hackwave is the record</text>
      </Frame>
    </g>
  )
}

function FinalSite() {
  return (
    <g>
      <Frame x={140} y={40} w={480} h={300} title="earlier site">
        <rect className="block b1" x="24" y="20" width="400" height="28" rx="4" />
        <rect className="block b2" x="24" y="60" width="180" height="120" rx="6" />
        <rect className="block b3" x="220" y="60" width="204" height="54" rx="6" />
        <rect className="block b4" x="220" y="126" width="204" height="54" rx="6" />
        <text className="quiet" x="24" y="214">an experiment · no README to invent from</text>
      </Frame>
    </g>
  )
}

function Laptop({ x, y, w, h, title, children }) {
  return (
    <g className="device">
      <ellipse className="seat" cx={x + w / 2} cy={y + h + 20} rx={w * 0.48} ry="12" />
      <Frame x={x} y={y} w={w} h={h} title={title}>{children}</Frame>
      <path className="base" d={`M${x + 28} ${y + h - 2} H${x + w - 28} l 34 18 H${x - 6} Z`} />
      <rect className="keys" x={x + 48} y={y + h + 4} width={Math.max(40, w - 96)} height="7" rx="2" />
      <path className="hinge" d={`M${x + 36} ${y + h - 2} H${x + w - 36}`} />
    </g>
  )
}

function Frame({ x, y, w, h, title, children }) {
  return (
    <g className="device">
      <rect className="bezel" x={x} y={y} width={w} height={h} rx="14" />
      <rect className="bezel-shine" x={x + 1} y={y + 1} width={w - 2} height="10" rx="8" />
      <circle className="dot" cx={x + 18} cy={y + 18} r="3.2" />
      <circle className="dot" cx={x + 30} cy={y + 18} r="3.2" />
      <circle className="dot" cx={x + 42} cy={y + 18} r="3.2" />
      <text className="cap" x={x + 54} y={y + 22}>{title}</text>
      <rect className="glass" x={x + 12} y={y + 34} width={w - 24} height={h - 50} rx="7" />
      <g transform={`translate(${x + 12} ${y + 34})`}>{children}</g>
    </g>
  )
}

function Doc({ x, y, title, delay = "0s" }) {
  return (
    <g className="doc" style={{ animationDelay: delay }}>
      <rect x={x} y={y} width="92" height="112" rx="4" />
      <text x={x + 10} y={y + 24}>{title}</text>
      <line className="rule" x1={x + 12} y1={y + 42} x2={x + 78} y2={y + 42} />
      <line className="rule" x1={x + 12} y1={y + 56} x2={x + 70} y2={y + 56} />
      <line className="rule" x1={x + 12} y1={y + 70} x2={x + 74} y2={y + 70} />
    </g>
  )
}

function Note({ x, y, w, h, kicker, body, warn = false }) {
  return (
    <g className={warn ? "note warn" : "note"}>
      <rect x={x} y={y} width={w} height={h} rx="4" />
      <path d={`M${x + w - 18} ${y} h18 v18 h-18 Z`} />
      <text className="cap" x={x + 10} y={y + 22}>{kicker}</text>
      <text className="type" x={x + 10} y={y + 46}>{body}</text>
    </g>
  )
}

function Database({ x, y, label }) {
  return (
    <g className="db">
      <ellipse cx={x} cy={y} rx="46" ry="16" />
      <path d={`M${x - 46} ${y} v70 a46 16 0 0 0 92 0 v-70`} />
      <ellipse cx={x} cy={y + 70} rx="46" ry="16" />
      <text className="quiet" x={x} y={y + 110} textAnchor="middle">{label}</text>
    </g>
  )
}

function Cloud({ x, y }) {
  return (
    <g className="cloud">
      <ellipse cx={x + 40} cy={y + 28} rx="54" ry="26" />
      <ellipse cx={x + 10} cy={y + 34} rx="28" ry="18" />
      <ellipse cx={x + 74} cy={y + 34} rx="26" ry="16" />
      <text className="quiet" x={x + 40} y={y + 32} textAnchor="middle">cloud</text>
    </g>
  )
}

function Verdict({ y, label, hot = false }) {
  return (
    <g className={hot ? "verdict hot" : "verdict"}>
      <rect x="360" y={y} width="180" height="48" rx="8" />
      <text className="type" x="378" y={y + 30}>{label}</text>
    </g>
  )
}

function Rotor({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="rotor">
        <circle r="22" />
        <path d="M-18 0 H18 M0 -18 V18" />
      </g>
    </g>
  )
}

function Callout({ x, y, text }) {
  return <text className="tiny" x={x} y={y}>{text}</text>
}

function Card({ x, y, title, lift = false }) {
  return (
    <g className={lift ? "card lift" : "card"}>
      <polygon points={`${x},${y + 70} ${x + 46},${y + 48} ${x + 110},${y + 70} ${x + 64},${y + 92}`} />
      <polygon points={`${x},${y + 70} ${x},${y + 18} ${x + 64},${y - 4} ${x + 64},${y + 48}`} />
      <polygon points={`${x + 64},${y - 4} ${x + 110},${y + 18} ${x + 110},${y + 70} ${x + 64},${y + 48}`} />
      <text x={x + 18} y={y + 58}>{title}</text>
    </g>
  )
}

function Item({ x, y, label }) {
  return (
    <g>
      <rect className="goods" x={x} y={y} width="46" height="46" rx="8" />
      {label && <text className="quiet" x={x} y={y + 64}>{label}</text>}
    </g>
  )
}

function Agent({ radius, delay, duration }) {
  return (
    <g className="mote" style={{ animationDelay: delay, animationDuration: duration }}>
      <polygon transform={`translate(${380 - radius} 183)`} points="0,0 0,14 16,7" />
    </g>
  )
}
