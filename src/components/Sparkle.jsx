// Four-point sparkle, derived from the logo. Decorative only.
export default function Sparkle({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <path d="M50 0C51.5 38 62 48.5 100 50C62 51.5 51.5 62 50 100C48.5 62 38 51.5 0 50C38 48.5 48.5 38 50 0Z" />
    </svg>
  )
}
