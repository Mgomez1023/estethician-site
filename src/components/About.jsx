import { images } from '../content/images.js'
import { about } from '../content/sections.js'
import { vision } from '../content/site.js'
import ArchFrame from './ArchFrame.jsx'
import Copy from './Copy.jsx'
import './About.css'

export default function About() {
  return (
    <section id="about" className="about section" aria-labelledby="about-title">
      <div className="about__inner container">
        {/* Her portrait drops in via images.about */}
        <ArchFrame image={images.about} seed={1} className="about__photo" />
        <div className="about__text">
          <h2 id="about-title" className="section-title">
            Meet the Skin Fairy
          </h2>
          {about.story.map((text) => (
            <Copy key={text} text={text} />
          ))}
          <p className="about__vision">{vision}</p>
        </div>
      </div>
    </section>
  )
}
