import { policies, prep } from '../content/sections.js'
import Copy from './Copy.jsx'
import './BeforeVisit.css'

export default function BeforeVisit() {
  return (
    <section id="before-your-visit" className="before section" aria-labelledby="before-title">
      <div className="container">
        <div className="before__row">
          <h2 id="before-title" className="section-title">
            Before your visit
          </h2>
          <ul className="before__prep" role="list">
            {prep.map((item) => (
              <li key={item.id}>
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
