// Every image slot on the site reads from this one file.
// To drop in a photo: put it in public/photos/, then set `src` (e.g. '/photos/about.jpg'),
// a real `alt`, and optionally `position` (CSS object-position, e.g. '50% 25%').
// While `src` is null the slot shows the PLACEHOLDER wash illustration.
// No photorealistic people or faces unless they are her real photos (see CLAUDE.md).
//
// STAND-IN photos: free Unsplash stock (Unsplash License), objects only, loaded from Unsplash's
// own image servers. Swap each one for her real photo when it arrives.
const stock = (id, alt, position = '50% 50%') => ({
  src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=720&h=900&q=75`,
  alt,
  position,
})

const empty = { src: null, alt: '', position: '50% 50%' }

export const images = {
  hero: { ...empty, position: '50% 30%' },
  about: { ...empty, position: '50% 25%' },
  // Keys must match the item ids in services.js, or the photo won't show.
  services: {
    'facial-tier-PP': stock('1527061011665-3652c757a4d4', 'Pink peony in full bloom'), // unsplash.com/photos/9A_peGrSbZc
    'facial-tier-C9': stock('1785551715089-48e34e305f6d', 'Lit candle with a sprig of eucalyptus'), // unsplash.com/photos/cvXXLNnAXiU
    'facial-tier-DD': stock('1623057232306-f23fbe415816', 'Water droplets on a green leaf'), // unsplash.com/photos/jRUcBdDyKak
    'facial-tier-SP': stock('1626783416763-67a92e5e7266', 'Green clay mask in a small bowl'), // unsplash.com/photos/0BEqLfQwVzM
    'korean-lash-lift': stock('1600595289052-bcab428c5b82', 'Pink cosmos flowers on curved stems'), // unsplash.com/photos/pXqAMSHIfXs
    'korean-lash-lift-plus-tint': stock('1712925371019-bd6f9fde8c6a', 'Two pink flower buds'), // unsplash.com/photos/kORNoCDVWzg
    'tooth-gem-single': stock('1596213411964-ee96819a396c', 'Clear faceted crystal casting a star of light'), // unsplash.com/photos/dcniOOqByj0
    'tooth-gem-double': stock('1596213412153-4cfefe362001', 'Clear crystal and its reflection'), // unsplash.com/photos/vSJpXjUzXPA
    'tooth-gem-butterfly': stock('1761852281574-48d871a41ee4', 'Small blue butterfly on a pink flower'), // unsplash.com/photos/3KkEfjC_I-Q
    'tooth-gem-custom': stock('1648942754609-2d5593c5e23e', 'Colorful craft gems in different shapes'), // unsplash.com/photos/RKlpNLbW7N0
    'wax-underarm': stock('1655169947079-5b2a38815147', 'Honey dripping from a wooden dipper'), // unsplash.com/photos/vpNFnrSFJWI
    'wax-lip': stock('1675419940490-051377d6bc6c', 'Golden honey on a wooden dipper'), // unsplash.com/photos/KlG7j4F8tl4
  },
}
