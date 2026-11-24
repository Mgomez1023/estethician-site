// Every image slot on the site reads from this one file.
// To drop in a photo: put it in public/photos/, then set `src` (e.g. '/photos/about.jpg'),
// a real `alt`, and optionally `position` (CSS object-position, e.g. '50% 25%').
// While `src` is null the slot shows the PLACEHOLDER wash illustration.
// No photorealistic people or faces unless they are her real photos (see CLAUDE.md).
const empty = { src: null, alt: '', position: '50% 50%' }

export const images = {
  hero: { ...empty, position: '50% 30%' },
  about: { ...empty, position: '50% 25%' },
  services: {
    'tooth-gem-basic': empty,
    'tooth-gem-model': empty,
    'tooth-gem-complex': empty,
    'facial-tier-1': empty,
    'facial-tier-2': empty,
    'facial-tier-3': empty,
    'korean-lash-lift': empty,
    'wax-underarm': empty,
    'wax-lip': empty,
    'wax-eyebrows': empty,
    'back-facial': empty,
  },
}
