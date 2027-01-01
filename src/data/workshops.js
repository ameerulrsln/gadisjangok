// OUR WORKSHOPS section (#workshops)
// Images live in: public/images/workshops/
// Replace a photo by dropping the file in that folder and updating the img() name below.

// `by` is the Instagram name of whoever runs the workshop, without the @.

import { img } from './images.js'

export const workshops = [
  {
    art: 'batik',
    tag: 'Most Loved',
    img: img('workshops', 'batik.jpg'),
    alt: 'Batik Painting Workshop',
    title: 'Batik Painting',
    by: 'alililae',
    desc: "Learn the traditional wax-resist technique on fabric. Design your own patterns and leave with a one-of-a-kind wearable piece of art you made yourself.",
    meta: ['3 hours', 'Max 10 pax', 'All levels'],
  },
  {
    art: 'zine',
    img: img('workshops', 'zine.jpg'),
    alt: 'Zine Workshop',
    title: 'Zine Workshop',
    by: 'ilustrasiyaya',
    desc: 'Cut, paste, draw and collage your way to a mini-magazine. Express yourself across 8 tiny pages. No art experience needed, just curiosity.',
    meta: ['2 hours', 'Max 12 pax', 'All levels'],
  },
  {
    art: 'flowers',
    img: img('workshops', 'flower.jpg'),
    alt: 'Flower Making Workshop',
    title: 'Flower Making',
    by: 'rubireka.co',
    desc: 'Craft delicate fabric or paper blooms using traditional techniques. Make a beautiful bouquet you can keep forever as a timeless keepsake.',
    meta: ['2.5 hours', 'Max 8 pax', 'All levels'],
  },
]
