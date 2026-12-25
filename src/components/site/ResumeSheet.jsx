// The one-page résumé layout. Content comes from src/content/resume.json or resume-template.json.
export default function ResumeSheet({ data, heading = "h2" }) {
  const Name = heading
  const linkable = !data.contacts.some((item) => item.href.includes("example.com"))
  return (
    <article className="sheet">
      <header>
        <Name className="sheet-name">{data.name}</Name>
        <p className="sheet-role">{data.headline}</p>
        <p className="sheet-contact">
          <span>{data.location}</span>
          {data.contacts.map((item) => linkable
            ? <a key={item.label} href={item.href}>{item.label}</a>
            : <b key={item.label}>{item.label}</b>)}
        </p>
      </header>
      {data.sections.map((section) => (
        <section key={section.title}>
          <h3>{section.title}</h3>
          {section.text && <p>{section.text}</p>}
          {section.items?.map((item) => (
            <div key={item.title + item.right} className="sheet-item">
              <div className="sheet-line">
                <p><strong>{item.title}</strong>{item.sub && <> <span>{item.sub}</span></>}</p>
                {item.rightHref && linkable ? <a href={item.rightHref}>{item.right}</a> : <em>{item.right}</em>}
              </div>
              {item.text && <p>{item.text}</p>}
              {item.points && <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>}
            </div>
          ))}
          {section.rows?.map(([name, text]) => <p key={name} className="sheet-row"><strong>{name}</strong> <span>{text}</span></p>)}
        </section>
      ))}
    </article>
  )
}
