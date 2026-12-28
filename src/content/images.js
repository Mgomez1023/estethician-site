// Every image slot on the site reads from this one file.
// To drop in a photo: put it in public/photos/, then set `src` (e.g. '/photos/about.jpg'),
// a real `alt`, and optionally `position` (CSS object-position, e.g. '50% 25%').
// While `src` is null the slot shows the PLACEHOLDER wash illustration.
// No photorealistic people or faces unless they are her real photos (see CLAUDE.md).
//
// STAND-IN photos: free Unsplash stock (Unsplash License), objects only, loaded from Unsplash's
// own image servers. Swap each one for her real photo when it arrives.
const stock = (id, alt, crop = 'center') => ({
  src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&crop=${crop}&w=720&h=900&q=75`,
  alt,
  position: '50% 50%',
})

const empty = { src: null, alt: '', position: '50% 50%' }

export const images = {
  hero: { ...empty, position: '50% 30%' },
  about: { ...empty, position: '50% 25%' },
  // Keys must match the item ids in services.js, or the photo won't show.
  services: {
    'facial-tier-PP': stock('1796370016633-4b63f740d191', 'Rose quartz facial roller on pink fabric'), // unsplash.com/photos/Zou3IhqtNEk
    'facial-tier-C9': stock('1585945037805-5fd82c2e60b1', 'Smear of white cream on a beige surface'), // unsplash.com/photos/kD9qprR6HBI
    'facial-tier-DD': stock('1741896135512-084b251887f7', 'Facial serum bottle with its dropper'), // unsplash.com/photos/BlcA2-o-7IM
    'facial-tier-SP': stock('1626783416763-67a92e5e7266', 'Green clay mask in a small bowl'), // unsplash.com/photos/0BEqLfQwVzM
    'korean-lash-lift': stock('1590005298234-fdc7ff540468', 'Eyelash curlers and lashes on blue'), // unsplash.com/photos/up1YpJMhdgk
    'korean-lash-lift-plus-tint': stock('1512207128881-1baee87126fb', 'Mascara wand on a pale stone surface'), // unsplash.com/photos/hfIqGRZMdkA
    'tooth-gem-single': stock('1596213411964-ee96819a396c', 'Clear faceted crystal casting a star of light'), // unsplash.com/photos/dcniOOqByj0
    'tooth-gem-double': stock('1707466982048-f06e0ced30cc', 'Two round crystals on red velvet'), // unsplash.com/photos/aYnEF0zoRSo
    'tooth-gem-butterfly': stock('1648942754609-2d5593c5e23e', 'Colorful gems, one shaped like a flower', 'entropy'), // unsplash.com/photos/RKlpNLbW7N0
    'tooth-gem-custom': stock('1633060395373-75fdc9d1a734', 'Organizer filled with tiny silver beads'), // unsplash.com/photos/EECnz8l03WQ
    'wax-underarm': stock('1711562963748-68e34987967a', 'Wooden applicators and white beads'), // unsplash.com/photos/Z8ooE10lWtQ
    'wax-lip': stock('1696192410531-dc179772a0e8', 'Golden sugar wax dripping into a jar'), // unsplash.com/photos/dFAdCxeJmwo
  },
}
