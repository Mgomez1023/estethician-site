import logo from '../../assets/logo.png'
import { contact, nav } from '../content/site.js'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="contact" className="site-footer" aria-labelledby="contact-title">
      <div className="site-footer__inner container">
        <div className="site-footer__brand">
          <img src={logo} alt="Skin Fairy Co." width="1536" height="1024" loading="lazy" />
          <p>Personalized skincare in a calm, holistic space.</p>
        </div>

        <div className="site-footer__col">
          <h2 id="contact-title" className="site-footer__title">
            Contact
          </h2>
          {/* PLACEHOLDER: contact details not supplied yet */}
          <p>{contact.email}</p>
          <p>{contact.instagram}</p>
        </div>

        <div className="site-footer__col">
          <h2 className="site-footer__title">Visit</h2>
          <p>{contact.location}</p>
          <p>{contact.hours}</p>
        </div>

        <nav className="site-footer__col" aria-label="Footer">
          <h2 className="site-footer__title">Explore</h2>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="site-footer__base container">
        <p>© {year} Skin Fairy Co.</p>
        <p>Esthetics student working toward an Illinois license.</p>
      </div>
    </footer>
  )
}
