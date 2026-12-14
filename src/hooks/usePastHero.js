import { useEffect, useState } from 'react'

// Scroll state relative to the hero, from IntersectionObserver only (no scroll listener,
// no layout reads):
// - scrolled: the page has left the very top (the hero's sentinel is out of view)
// - past: the hero has scrolled fully up behind the fixed header
export default function usePastHero() {
  const [state, setState] = useState({ scrolled: false, past: false })

  useEffect(() => {
    const hero = document.getElementById('hero')
    const sentinel = hero?.querySelector('[data-scroll-sentinel]')
    if (!hero) return undefined
    const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) * 16 || 88

    const pastIo = new IntersectionObserver(
      ([entry]) => {
        const past = !entry.isIntersecting && entry.boundingClientRect.top < 0
        setState((s) => (s.past === past ? s : { ...s, past }))
      },
      { rootMargin: `-${Math.round(headerH)}px 0px 0px 0px` },
    )
    pastIo.observe(hero)

    const topIo = new IntersectionObserver(([entry]) => {
      const scrolled = !entry.isIntersecting
      setState((s) => (s.scrolled === scrolled ? s : { ...s, scrolled }))
    })
    if (sentinel) topIo.observe(sentinel)

    return () => {
      pastIo.disconnect()
      topIo.disconnect()
    }
  }, [])

  return state
}
