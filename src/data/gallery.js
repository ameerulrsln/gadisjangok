// OUR WORKS / gallery section (#gallery)
// Images live in: public/images/gallery/
//
// `art` is the illustration shown until the matching file exists in that folder
// (names are listed at the bottom of src/components/art/scenes.jsx).
// `modifier` controls the grid shape: 'tall' | 'wide' | '' (normal).

import { img } from './images.js'

export const galleryItems = [
  { art: 'cloth', modifier: 'tall', img: img('gallery', 'work-1.jpg'), alt: 'Batik painting in progress' },
  { art: 'crochet', modifier: '', img: img('gallery', 'work-2.jpg'), alt: 'Handmade craft detail' },
  { art: 'spread', modifier: 'wide', img: img('gallery', 'work-3.jpg'), alt: 'Zine spread made at a workshop' },
  { art: 'makers', modifier: 'wide', img: img('gallery', 'work-4.jpg'), alt: 'Workshop table full of makers' },
  { art: 'jar', modifier: '', img: img('gallery', 'work-5.jpg'), alt: 'Finished paper flower bouquet' },
]
