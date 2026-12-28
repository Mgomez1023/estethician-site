import { appointmentTypes, serviceGroups } from '../content/services.js'
import { images } from '../content/images.js'
import ServiceCard from './ServiceCard.jsx'
import './Services.css'

export default function Services() {
  const [first, second, third] = appointmentTypes

  return (
    <section id="services" className="services section" aria-labelledby="services-title">
      <div className="container">
        <header className="section-head">
          <h2 id="services-title" className="section-title">
            Services
          </h2>
          <p className="lede">
            Every treatment is personalized to your skin. You choose the kind of appointment: {first},{' '}
            {second}, or {third}.
          </p>
        </header>

        <div className="service-groups">
          {serviceGroups.map((group) => (
            <section key={group.id} className="service-group" aria-labelledby={`${group.id}-title`}>
              <div className="service-group__head">
                <h3 id={`${group.id}-title`} className="service-group__title">
                  {group.name}
                </h3>
                {group.note && <p className="placeholder-note">{group.note}</p>}
              </div>
              <ul className="service-grid shelf" role="list">
                {group.items.map((item, i) => (
                  <li key={item.id}>
                    <ServiceCard
                      groupName={group.name}
                      item={item}
                      image={images.services[item.id]}
                      seed={i}
                    />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
