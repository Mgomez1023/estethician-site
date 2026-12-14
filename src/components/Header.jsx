import { useEffect, useRef, useState } from 'react'
import logo from '../../assets/logo-hero-560.webp'
import { bookHref, nav } from '../content/site.js'
import usePastHero from '../hooks/usePastHero.js'
import './Header.css'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { scrolled, past: pastHero } = usePastHero()
  const menuButton = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header" data-scrolled={scrolled} data-past-hero={pastHero}>
      {/* Two stacked backdrops so the change is an opacity fade: wash over the hero, cream after */}
      <div className="site-header__backdrop site-header__backdrop--wash" aria-hidden="true" />
      <div className="site-header__backdrop" aria-hidden="true" />
      <div className="site-header__inner container">
        <button
          ref={menuButton}
          className="site-header__menu"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="site-header__menu-icon" aria-hidden="true" />
          <span className="visually-hidden">Menu</span>
        </button>

        <nav className="site-nav" id="site-nav" aria-label="Main" data-open={open}>
          <ul>
            {nav.map((item) => (
              <li key={item.href} className={item.end ? 'site-nav__end' : undefined}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Small logo: hidden while the hero's big logo is in view, fades in after. */}
        <a className="site-header__brand" href="#top" aria-hidden={!pastHero} tabIndex={pastHero ? undefined : -1}>
          <img src={logo} alt="Skin Fairy Co., back to top" width="560" height="468" />
        </a>

        {/* Goes through bookHref (BOOKING_LIVE switch in content/site.js) */}
        <a className="pill site-header__book" href={bookHref} aria-label="Book a visit">
          {/* one inline wrapper so the space survives inside the flex pill */}
          <span>
            Book<span className="site-header__book-rest"> a visit</span>
          </span>
        </a>
      </div>
    </header>
  )
}
