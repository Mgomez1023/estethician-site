import Sparkle from './Sparkle.jsx'
import './ArchFrame.css'

// An arch-shaped image slot fed from src/content/images.js.
// With no photo yet it renders the PLACEHOLDER wash illustration.
export default function ArchFrame({ image, seed = 0, className = '' }) {
  const hasPhoto = Boolean(image && image.src)

  return (
    <div className={`arch-frame ${className}`} style={{ '--seed': seed % 4 }}>
      {hasPhoto ? (
        <img
          src={image.src}
          alt={image.alt}
          style={{ objectPosition: image.position }}
          loading="lazy"
          decoding="async"
        />
      ) : (
        // PLACEHOLDER illustration until her photos arrive
        <div className="arch-frame__placeholder" aria-hidden="true">
          <span className="arch-frame__glow" />
          <span className="arch-frame__hill" />
          <Sparkle className="arch-frame__sparkle" />
        </div>
      )}
    </div>
  )
}
