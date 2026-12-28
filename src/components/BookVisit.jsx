import { appointmentStyles } from '../content/sections.js'
import { bookHref } from '../content/site.js'
import './BookVisit.css'

// Every Book button lands here until BOOKING_LIVE is on (content/site.js).
export default function BookVisit() {
  const live = bookHref !== '#book'

  return (
    <section id="book" className="book section" aria-labelledby="book-title">
      <div className="book__inner container">
        <div className="book__lead">
          <h2 id="book-title" className="section-title">
            Book a visit
          </h2>
          {live ? (
            <>
              <p className="lede">Choose a treatment and a time that suits you.</p>
              <a className="pill pill--lg" href={bookHref}>
                See open times
              </a>
            </>
          ) : (
            <p className="lede">Online booking opens soon.</p>
          )}
        </div>
        <div>
          <h3 className="book__subtitle">Choose the mood of your visit</h3>
          <ul className="book__styles" role="list">
            {appointmentStyles.map((s) => (
              <li key={s.id}>
                <h4 className="book__style">{s.title}</h4>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
