// Copy source of truth: mission and vision exactly as Martin supplied them.
export const mission =
  "My mission is to provide personalized skincare treatments that enhance each client's natural beauty and promote healthy, radiant skin. Through customized skincare services and innovative Korean skincare techniques, I strive to rejuvenate the skin from the inside out, while helping every client feel confident and refreshed."

export const vision =
  'My vision is to create a calming, holistic space where clients can escape the stresses of everyday life, feel comfortable in their own skin, and experience a sense of relaxation and renewal. I aspire to provide more than just skincare treatments by creating a welcoming environment where every experience feels therapeutic, restorative, and uplifting.'

// `end: true` puts the item on the right of the desktop header, next to the Book pill.
export const nav = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#before-your-visit', label: 'Before your visit' },
  { href: '#contact', label: 'Contact', end: true },
]

// Booking. Every "Book" button on the site uses `bookHref`, so this is the one switch.
// TODO(booking): once a provider is chosen, set BOOKING_URL and flip BOOKING_LIVE to true
// (or open the booking popup from pass 6). Until then Book goes to the #book placeholder.
export const BOOKING_LIVE = false
export const BOOKING_URL = null
export const bookHref = BOOKING_LIVE && BOOKING_URL ? BOOKING_URL : '#book'

// PLACEHOLDER: contact details not supplied yet.
export const contact = {
  location: '[CITY], IL',
  email: '[EMAIL]',
  instagram: '[INSTAGRAM]',
  hours: '[HOURS]',
}
