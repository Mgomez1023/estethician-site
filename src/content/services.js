// Service names are settled. Prices, durations and descriptions are PLACEHOLDERS
// until Martin supplies the refined packages.
const ph = { price: '[PRICE]', duration: '[DURATION]', description: '[DESCRIPTION]' }

export const appointmentTypes = ['silent', 'catch-up', 'music']

export const serviceGroups = [
  {
    id: 'tooth-gems',
    name: 'Tooth gems',
    items: [
      { id: 'tooth-gem-basic', name: 'Basic', ...ph },
      { id: 'tooth-gem-model', name: 'Model', ...ph },
      { id: 'tooth-gem-complex', name: 'Complex', ...ph },
    ],
  },
  {
    id: 'facials',
    name: 'Facials',
    note: '[PLACEHOLDER] Three to four tiers. Names and details coming.',
    items: [
      { id: 'facial-tier-1', name: '[FACIAL TIER 1]', ...ph },
      { id: 'facial-tier-2', name: '[FACIAL TIER 2]', ...ph },
      { id: 'facial-tier-3', name: '[FACIAL TIER 3]', ...ph },
    ],
  },
  {
    id: 'lash-lifts',
    name: 'Korean lash lifts',
    items: [{ id: 'korean-lash-lift', name: 'Korean lash lift', ...ph }],
  },
  {
    id: 'waxing',
    name: 'Waxing',
    items: [
      { id: 'wax-underarm', name: 'Underarm', ...ph },
      { id: 'wax-lip', name: 'Lip', ...ph },
      { id: 'wax-eyebrows', name: 'Eyebrows', ...ph },
    ],
  },
  {
    id: 'back-facials',
    name: 'Back facials',
    items: [{ id: 'back-facial', name: 'Back facial', ...ph }],
  },
]
