import { useEffect, useRef } from 'react'
import logo960 from '../../assets/logo-hero.webp'
import logo560 from '../../assets/logo-hero-560.webp'
import { bookHref } from '../content/site.js'
import HeroSparkles from './HeroSparkles.jsx'
import './Hero.css'

// Concept B, "Fairy dust": the logo is the whole first screen, sparkles drift from the fairy's hand.
// On scroll the logo shrinks a little, the dust floats up, and the content settles slightly
// slower than the page so the cream arch sheet (Intro) rises over it like a curtain.
export default function Hero() {
  const heroRef = useRef(null)
  const glowRef = useRef(null)
  const logoRef = useRef(null)
  const dustRef = useRef(null)
  const copyRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const glow = glowRef.current
    const logo = logoRef.current
    const dust = dustRef.current
    const copy = copyRef.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')

    let height = hero.offsetHeight
    let frame = 0
    let listening = false

    const apply = () => {
      frame = 0
      const p = Math.min(1, Math.max(0, window.scrollY / height))
      // Transforms go on the leaves, not a wrapper: a transformed wrapper would isolate
      // the logo's multiply blend from the hero background.
      const settle = p * height * 0.16
      const shift = `translate3d(0, ${settle.toFixed(1)}px, 0)`
      glow.style.transform = shift
      copy.style.transform = shift
      logo.style.transform = `${shift} scale(${(1 - 0.1 * p).toFixed(4)})`
      dust.style.transform = `translate3d(0, ${(settle - p * 150).toFixed(1)}px, 0)`
      dust.style.opacity = (1 - 0.7 * p).toFixed(3)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply)
    }
    const onResize = () => {
      height = hero.offsetHeight
      onScroll()
    }
    const listen = (on) => {
      if (on === listening) return
      listening = on
      const method = on ? 'addEventListener' : 'removeEventListener'
      window[method]('scroll', onScroll, { passive: true })
      window[method]('resize', onResize, { passive: true })
      if (on) onScroll()
    }
    const reset = () => {
      for (const el of [glow, logo, dust, copy]) el.style.transform = ''
      dust.style.opacity = ''
    }

    // Only work while the hero is on screen; CSS pauses the dust keyframes off-screen too.
    const io = new IntersectionObserver(([entry]) => {
      hero.dataset.active = String(entry.isIntersecting)
      listen(entry.isIntersecting && !reduce.matches)
    })
    io.observe(hero)

    const onReduceChange = () => {
      if (reduce.matches) {
        listen(false)
        reset()
      } else if (hero.dataset.active === 'true') {
        listen(true)
      }
    }
    reduce.addEventListener('change', onReduceChange)

    return () => {
      io.disconnect()
      listen(false)
      reduce.removeEventListener('change', onReduceChange)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section id="hero" ref={heroRef} className="hero" aria-labelledby="hero-title" data-active="true">
      <span className="hero__sentinel" data-scroll-sentinel aria-hidden="true" />
      <div className="hero__inner container">
        <div className="hero__mark">
          <div ref={glowRef} className="hero__glow" aria-hidden="true" />
          <img
            ref={logoRef}
            className="hero__logo"
            src={logo960}
            srcSet={`${logo560} 560w, ${logo960} 960w`}
            sizes="(max-width: 53.75rem) 260px, min(30vw, 440px)"
            alt="Skin Fairy Co."
            width="960"
            height="802"
            fetchPriority="high"
          />
          <div ref={dustRef} className="hero__dust">
            <HeroSparkles />
          </div>
        </div>

        <div ref={copyRef} className="hero__copy">
          <h1 id="hero-title" className="hero__title">
            Personalized skincare that enhances your natural beauty.
          </h1>
          <p className="hero__line">Facials, Korean lash lifts, waxing, back facials and tooth gems.</p>

          {/* Goes through bookHref (BOOKING_LIVE switch in content/site.js) */}
          <a className="pill pill--lg hero__book" href={bookHref}>
            Book a visit
          </a>
        </div>
      </div>
    </section>
  )
}
