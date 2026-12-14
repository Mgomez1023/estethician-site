// A simple titled section whose content is still to come.
export default function StubSection({ id, title, note, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section-head">
          <h2 id={`${id}-title`} className="section-title">
            {title}
          </h2>
          {children}
          {note && <p className="placeholder-note">{note}</p>}
        </header>
      </div>
    </section>
  )
}
