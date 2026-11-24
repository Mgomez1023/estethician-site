import './Hero.css'

// PLACEHOLDER hero block. Replaced by concept A, B or C once she picks.
// Its job for now: hold the h1, the main CTA, and the wash the arch sheet rises over.
export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__inner container">
        <p className="placeholder-note">[HERO PLACEHOLDER: concept A, B or C]</p>
        <h1 id="hero-title" className="hero__title">
          Skin Fairy Co.
        </h1>
        <p className="hero__line">Personalized skincare in a calm, holistic space.</p>
        <div className="hero__ctas">
          {/* PLACEHOLDER: opens the booking popup once it exists (pass 6) */}
          <a className="pill pill--lg" href="#book">
            Book a visit
          </a>
          <a className="text-link" href="#services">
            See services
          </a>
        </div>
      </div>
    </section>
  )
}
