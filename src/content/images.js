// Every image slot on the site reads from this one file.
// To drop in a photo: put it in public/photos/, then set `src` (e.g. '/photos/about.jpg'),
// a real `alt`, and optionally `position` (CSS object-position, e.g. '50% 25%').
// While `src` is null the slot shows the PLACEHOLDER wash illustration.
// No photorealistic people or faces unless they are her real photos (see CLAUDE.md).
const empty = { src: null, alt: '', position: '50% 50%' }

export const images = {
  hero: { ...empty, position: '50% 30%' },
  about: { ...empty, position: '50% 25%' },
  // Keys must match the item ids in services.js, or the photo won't show.
  services: {
    'facial-tier-PP': empty,
    'facial-tier-C9': empty,
    'facial-tier-DD': empty,
    'facial-tier-SP': empty,
    'korean-lash-lift': empty,
    'korean-lash-lift-plus-tint': empty,
    'tooth-gem-single': empty,
    'tooth-gem-double': empty,
    'tooth-gem-butterfly': empty,
    'tooth-gem-custom': empty,
    'wax-underarm': empty,
    'wax-lip': empty,
  },
}
