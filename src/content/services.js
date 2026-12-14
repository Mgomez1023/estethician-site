// Service names are settled. Prices, durations and descriptions are PLACEHOLDERS
// until Martin supplies the refined packages.
const ph = { price: '[PRICE]', duration: '[DURATION]', description: '[DESCRIPTION]' }

export const appointmentTypes = ['silent', 'catch-up', 'music']

export const serviceGroups = [
  {
    id: 'facials',
    name: 'Facials',
    note: '[PLACEHOLDER] Three to four tiers. Names and details coming.',
    items: [
      { id: 'facial-tier-PP', name: 'Pixie Perfect', price: '$115', duration: '75 minutes', description: 'Our signature anti-aging facial designed to refresh, firm, and rejuvenate the skin. Featuring nourishing Korean skincare, targeted serums, and age-supporting ingredients for a youthful glow.' },
      { id: 'facial-tier-C9', name: 'Cloud 9', price: '$95', duration: '60 minutes', description: 'A dreamy, calming facial for sensitive, stressed, or irritated skin. Focuses on soothing, barrier support, and restoring comfort with gentle Korean skincare.' },
      { id: 'facial-tier-DD', name: 'Dew Drop', price: '$105', duration: '60 minutes', description: 'A hydration-packed facial designed for thirsty, dehydrated skin. Featuring moisture-rich Korean products, hydrating ampoules, and nourishing masks for a plump, dewy complexion.' },
      { id: 'facial-tier-SP', name: 'Sugar Plum', price: '$125', duration: '75-90 minutes', description: 'Our corrective facial customized to target your skin concerns. Incorporates targeted exfoliation, extractions when appropriate, and specialized modalities based on your skin’s needs.'}
    ],
  },
  {
    id: 'lash-lifts',
    name: 'Korean lash lifts',
    items: [
      { id: 'korean-lash-lift', name: 'Korean Lash Lift', price: '$95', duration: '60 minutes', description: 'A gentle, innovative treatment that lifts and enhances your natural lashes from the root, creating a soft, beautiful curl and an effortlessly wide-eyed look. Perfect for a naturally polished, low-maintenance finish' },
      { id: 'korean-lash-lift-plus-tint', name: 'Korean Lash Lift + Tint', price: '$115', duration: '75 minutes', description: 'Enhance your natural lashes with a beautiful lift and rich tint for added curl, depth, and definition. Wake up to effortlessly darker, fuller-looking lashes without the need for mascara'}
    ],
  },
  {
    id: 'tooth-gems',
    name: 'Tooth gems',
    items: [
      { id: 'tooth-gem-single', name: 'Single Gem', price: '$50', duration: '30 minutes', description: 'One single round Swarovski Crystal.' },
      { id: 'tooth-gem-double', name: 'Double Gem', price: '$85', duration: '40 minutes', description: 'Two single Round Swarovski in any color and size of your choice' },
      { id: 'tooth-gem-butterfly', name: 'Butterfly/Flower Gem', price: '$100', duration: '40 minutes', description: 'In any size or color of your liking.' },
      { id: 'tooth-gem-custom', name: 'Complex Gem', price: '$120', duration: '40 minutes', description: 'A customized tooth gem design featuring multiple gems, creative patterns, and unique placements for a personalized sparkle.'}
    ],
  },
  {
    id: 'waxing',
    name: 'Waxing',
    items: [
      { id: 'wax-underarm', name: 'Underarm', price: '$20', duration: '20 minutes', description: 'A quick and effective wax that removes unwanted underarm hair, leaving skin smooth and soft.' },
      { id: 'wax-lip', name: 'Lip', price: '$10', duration: '10 minutes', description: 'A quick and effective wax that removes unwanted underarm hair, leaving skin smooth and soft.' },
    ],
  },
]
