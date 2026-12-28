// A paragraph of copy. Strings still in [square brackets] get the PLACEHOLDER styling.
export default function Copy({ text, className = '' }) {
  const isPlaceholder = text.startsWith('[')
  return <p className={`${className} ${isPlaceholder ? 'placeholder-note' : ''}`.trim() || undefined}>{text}</p>
}
