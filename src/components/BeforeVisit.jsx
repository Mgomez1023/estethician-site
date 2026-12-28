import { useState } from 'react'
import { policies, prep } from '../content/sections.js'
import Copy from './Copy.jsx'
import './BeforeVisit.css'

// The first prep entry applies to every visit. On phones the rest sit behind a treatment
// picker so people read only what they booked; wider screens show the whole list.
const [, ...treatments] = prep

export default function BeforeVisit() {
  const [picked, setPicked] = useState(treatments[0].id)

  return (
    <section id="before-your-visit" className="before section" aria-labelledby="before-title">
      <div className="container">
        <div className="before__row">
          <h2 id="before-title" className="section-title">
            Before your visit
          </h2>
          <div className="before__picker" role="group" aria-label="What are you coming in for?">
            {treatments.map((item) => (
              <button
                key={item.id}
                type="button"
                className="pill before__pick"
                aria-pressed={item.id === picked}
                onClick={() => setPicked(item.id)}
              >
                {item.title}
              </button>
            ))}
          </div>
          <ul className="before__prep" role="list" aria-live="polite">
            {prep.map((item, i) => (
              <li key={item.id} data-off={i > 0 && item.id !== picked ? '' : undefined}>
                <h3 className="before__label">{item.title}</h3>
                <Copy text={item.text} />
              </li>
            ))}
          </ul>
        </div>

        <h3 className="before__policies-title">Booking policies</h3>
        <ul className="before__policies" role="list">
          {policies.map((item) => (
            <li key={item.id}>
              <h4 className="before__label">{item.title}</h4>
              <Copy text={item.text} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
