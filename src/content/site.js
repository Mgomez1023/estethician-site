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

// Booking. The header and hero buttons use `bookHref`. Service cards use `serviceBookHref`,
// which opens that service's own Acuity link and falls back to `bookHref` if it has none.
// TODO(booking): set BOOKING_URL to her main Acuity scheduling page, fill in serviceBookingUrls, and flip BOOKING_LIVE
// to true. Until then Book goes to the #book placeholder.
export const BOOKING_LIVE = false
export const BOOKING_URL = null
export const bookHref = BOOKING_LIVE && BOOKING_URL ? BOOKING_URL : '#book'

// Acuity: Scheduling Page > Link > Direct links & embedding > pick the appointment type > Copy.
// Keys match the item ids in services.js.
export const serviceBookingUrls = {
  'facial-tier-PP': null,
  'facial-tier-C9': null,
  'facial-tier-DD': null,
  'facial-tier-SP': null,
  'korean-lash-lift': null,
  'korean-lash-lift-plus-tint': null,
  'tooth-gem-single': null,
  'tooth-gem-double': null,
  'tooth-gem-butterfly': null,
  'tooth-gem-custom': null,
  'wax-underarm': null,
  'wax-lip': null,
}

export const serviceBookHref = (id) => (BOOKING_LIVE && serviceBookingUrls[id]) || bookHref

// PLACEHOLDER: contact details not supplied yet.
export const contact = {
  location: '[CITY], IL',
  email: '[EMAIL]',
  instagram: '[INSTAGRAM]',
  hours: '[HOURS]',
}
