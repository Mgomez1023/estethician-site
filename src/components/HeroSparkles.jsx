import Sparkle from './Sparkle.jsx'

// Fairy dust: a few sparkles drifting up and out of the fairy's hand.
// Positioned from the hand (see .hero__dust in Hero.css). dx/dy are the end of the
// drift in px at desktop size (scaled on phones), s is size in px, d is duration in s.
// `wide` ones only show on wider screens (fewer sparkles on phones).
const DUST = [
  { dx: 40, dy: -120, s: 14, d: 9, delay: -1, tone: 'ink', o: 0.5 },
  { dx: 95, dy: -80, s: 10, d: 11, delay: -4, tone: 'sage', o: 0.85 },
  { dx: 18, dy: -175, s: 16, d: 12.5, delay: -7.5, tone: 'ink', o: 0.42 },
  { dx: 135, dy: -145, s: 12, d: 10, delay: -2.5, tone: 'blush', o: 0.95 },
  { dx: 72, dy: -205, s: 9, d: 13, delay: -9, tone: 'sage', o: 0.75, wide: true },
  { dx: 160, dy: -60, s: 12, d: 9.5, delay: -6, tone: 'ink', o: 0.45, wide: true },
  { dx: 58, dy: -42, s: 8, d: 8, delay: -3.5, tone: 'blush', o: 0.95, wide: true },
  { dx: 118, dy: -220, s: 10, d: 14, delay: -11, tone: 'ink', o: 0.38, wide: true },
]

export default function HeroSparkles() {
  return (
    <div className="hero__dust-field" aria-hidden="true">
      {DUST.map((p, i) => (
        <span
          key={i}
          className={`dust dust--${p.tone}${p.wide ? ' dust--wide' : ''}`}
          style={{
            '--dx': p.dx,
            '--dy': p.dy,
            '--s': `${p.s}px`,
            '--d': `${p.d}s`,
            '--delay': `${p.delay}s`,
            '--o': p.o,
          }}
        >
          <Sparkle />
        </span>
      ))}
    </div>
  )
}
