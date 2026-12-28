// Copy for About, Credentials, Before your visit and Book a visit.
// Anything in [square brackets] is a PLACEHOLDER: replace the whole string with her real words.
// The layouts adapt, so entries can be added, removed or left longer or shorter.

export const about = {
  story: [
    '[PLACEHOLDER: how she got into skincare, 2 to 3 sentences]',
    '[PLACEHOLDER: what a visit with her is like, 2 to 3 sentences]',
  ],
}

// Courses completed, never "licensed". Dates still to confirm with her.
export const credentials = [
  { id: 'accelerated', title: '5 Day Accelerated Esthetics', school: 'Aesthetics Exposed Education', date: '[DATE]' },
  { id: 'laser-safety', title: 'Laser Safety 101', school: 'Aesthetics Exposed Education', length: '2 hours', date: '[DATE]' },
  { id: 'laser-light', title: 'Introduction to Laser and Light Therapy', school: 'Aesthetics Exposed Education', length: '2 hours', date: '[DATE]' },
  { id: 'lash', title: 'Introduction to Classic Eyelash Extension', school: 'Training course', date: '[DATE]' },
  { id: 'brow', title: 'Brow Henna Expert, Brow Hybrid tint and mapping', school: 'Supercilium Academy', date: '[DATE]' },
]

// DRAFT: general prep advice, not from her yet. She needs to approve or rewrite every line.
export const prep = [
  { id: 'all', title: 'Every visit', text: 'Come a few minutes early so you can settle in. Tell me about any allergies or skin concerns before we start.' },
  { id: 'facials', title: 'Facials', text: 'Come with little or no makeup. Ask me how long to pause retinol, acids and scrubs beforehand.' },
  { id: 'lash-lifts', title: 'Korean lash lifts', text: 'Arrive with clean lashes and no mascara. If you wear contacts, bring your case so you can take them out.' },
  { id: 'tooth-gems', title: 'Tooth gems', text: 'Brush and floss right before you come in.' },
  { id: 'waxing', title: 'Waxing', text: 'Let the hair grow to about a quarter inch, and skip lotion that day. If you use retinol or acne medication, check with me before you book.' },
]

export const policies = [
  { id: 'deposit', title: 'Deposit', text: '[PLACEHOLDER: her deposit policy]' },
  { id: 'cancel', title: 'Canceling or rescheduling', text: '[PLACEHOLDER: how much notice she needs]' },
  { id: 'late', title: 'Running late', text: '[PLACEHOLDER: her grace period]' },
  { id: 'no-show', title: 'Missed visits', text: '[PLACEHOLDER: her no-show policy]' },
]

// DRAFT descriptions of the three appointment types. She should confirm them.
export const appointmentStyles = [
  { id: 'silent', title: 'Silent', text: 'No small talk. Close your eyes and rest.' },
  { id: 'catch-up', title: 'Catch-up', text: 'Chat as much as you like.' },
  { id: 'music', title: 'Music', text: 'Quiet company with music playing.' },
]
