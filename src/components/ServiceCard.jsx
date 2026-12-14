import ArchFrame from './ArchFrame.jsx'
import { bookHref } from '../content/site.js'

export default function ServiceCard({ groupName, item, image, seed }) {
  return (
    <article className="service-card">
      <ArchFrame image={image} seed={seed} className="service-card__photo" />
      <div className="service-card__body">
        <h4 className="service-card__title">{item.name}</h4>
        <p className="service-card__desc">{item.description}</p>
        <p className="service-card__meta">
          <span>
            <span className="visually-hidden">Price: </span>
            {item.price}
          </span>
          <span className="service-card__rule" aria-hidden="true" />
          <span>
            <span className="visually-hidden">Duration: </span>
            {item.duration}
          </span>
        </p>
        {/* PLACEHOLDER: opens the booking popup with this service selected (pass 6) */}
        <a className="pill service-card__book" href={bookHref} aria-label={`Book ${groupName}: ${item.name}`}>
          Book
        </a>
      </div>
    </article>
  )
}
