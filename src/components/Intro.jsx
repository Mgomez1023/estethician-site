import { mission } from '../content/site.js'
import Sparkle from './Sparkle.jsx'
import './Intro.css'

// The arch sheet: a cream sheet with a large rounded top that overlaps the hero.
// Static for now; the slide-up motion and word-by-word reveal come in passes 3 and 4.
export default function Intro() {
  return (
    <section id="intro" className="intro section" aria-labelledby="intro-title">
      <div className="intro__inner container">
        <Sparkle className="intro__sparkle" />
        <h2 id="intro-title" className="intro__title">
          A calming, holistic space to escape the stresses of everyday life.
        </h2>
        <p className="intro__mission">{mission}</p>
      </div>
    </section>
  )
}
