import { useEffect, useRef, useState } from 'react'
import logo from '../../assets/logo.png'
import { nav } from '../content/site.js'
import './Header.css'

export default function Header() {
  const [open, setOpen] = useState(false)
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
    <header className="site-header">
      <div className="site-header__inner container">
        <a className="site-header__brand" href="#top">
          <img src={logo} alt="Skin Fairy Co., back to top" width="1536" height="1024" />
        </a>

        <nav className="site-nav" id="site-nav" aria-label="Main" data-open={open}>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* PLACEHOLDER: opens the booking popup once it exists (pass 6) */}
        <a className="pill site-header__book" href="#book">
          Book a visit
        </a>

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
      </div>
    </header>
  )
}
