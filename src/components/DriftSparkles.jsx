import usePastHero from '../hooks/usePastHero.js'
import Sparkle from './Sparkle.jsx'
import './DriftSparkles.css'

// After the hero: a few sparkles drifting faintly down the page.
// They live in the side gutters (outside the text column) so they never cross copy.
// x is a viewport % position, y the resting height (vh) when motion is reduced; `wide` ones only show on wider screens.
const DRIFT = [
  { x: 2.2, y: 22, s: 13, d: 46, delay: -8, tone: 'sage', o: 0.5 },
  { x: 97.4, y: 64, s: 11, d: 54, delay: -30, tone: 'blush', o: 0.75 },
  { x: 4.6, y: 41, s: 10, d: 60, delay: -41, tone: 'ink', o: 0.25, wide: true },
  { x: 95.2, y: 33, s: 14, d: 50, delay: -17, tone: 'sage', o: 0.45, wide: true },
  { x: 1.6, y: 80, s: 9, d: 58, delay: -52, tone: 'blush', o: 0.7, wide: true },
]

export default function DriftSparkles() {
  const { past: pastHero } = usePastHero()

  return (
    <div className="drift" aria-hidden="true" data-on={pastHero}>
      {DRIFT.map((p, i) => (
        <span
          key={i}
          className={`drift__p drift__p--${p.tone}${p.wide ? ' drift__p--wide' : ''}`}
          style={{
            '--x': `${p.x}vw`,
            '--y': `${p.y}vh`,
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
