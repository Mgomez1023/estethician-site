import { credentials } from '../content/sections.js'
import './Credentials.css'

// A colonnade: one arch per course, standing on a shared floor line.
// Phones get the same arches as a swipe shelf.
export default function Credentials() {
  return (
    <section id="credentials" className="credentials section" aria-labelledby="credentials-title">
      <div className="container">
        <header className="section-head">
          <h2 id="credentials-title" className="section-title">
            Credentials
          </h2>
          <p className="lede">
            I’m an esthetics student working toward my Illinois license. These are the courses I’ve completed so far.
          </p>
        </header>
        <ul className="colonnade shelf" role="list">
          {credentials.map((c) => (
            <li key={c.id} className="colonnade__arch">
              <h3 className="colonnade__title">{c.title}</h3>
              <p className="colonnade__school">{c.school}</p>
              <p className="colonnade__meta">
                {c.length && <span>{c.length}</span>}
                <span>{c.date}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
