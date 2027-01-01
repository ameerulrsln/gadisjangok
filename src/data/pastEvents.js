// PAST EVENTS carousel (#events → "Where we've popped up")
// Images live in: public/images/events/past/
//
// Newest first, in the same order as the highlights on Instagram.
//   img      main photo. Leave it out and the `art` drawing shows instead.
//   sticker  optional small round photo on the corner (the highlight cover).
//   date     leave it out if you are not sure. Nothing shows in its place.
//   story    link to the Instagram highlight.
// When an event in upcomingEvents.js has happened, move its block to the top here.

import { img } from './images.js'

const highlight = (id) => `https://www.instagram.com/stories/highlights/${id}/`
const sticker = (file) => img('pastEvents', `stickers/${file}`)

export const pastEvents = [
  {
    img: img('pastEvents', 'pink-valley-2026.jpg'),
    alt: 'Illustrated Pink Valley poster with two women chatting and a "Beat cancer" polaroid',
    date: '23–25 October 2026 · 3PM–12AM',
    title: 'Pink Valley: Breast Cancer Awareness',
    loc: 'Valley Parking, PB Square',
    story: highlight('18140920795540024'),
  },
  {
    img: img('pastEvents', 'mixue-by-the-beach-2026.jpg'),
    alt: 'Red crown-shaped window at Mixue with paper flowers on the wall',
    date: '2–3 October 2026 · 3PM–10PM',
    title: 'Mixue by the Beach Grand Opening',
    loc: 'Mixue by the Beach',
    story: highlight('18445442962120637'),
  },
  {
    art: 'hut',
    alt: 'Beach hut with a Gadis Jangok banner',
    sticker: sticker('yan-ii.jpg'),
    stickerAlt: 'Paper flowers and fabric ribbons hanging at Yan Beach Cafe',
    title: 'Yan Beach Cafe II',
    story: highlight('18124866154701221'),
  },
  {
    art: 'spread',
    alt: 'Open zine with collage pages',
    title: 'PPAT',
    story: highlight('17943271881054707'),
  },
  {
    art: 'flowers',
    alt: 'Paper flower bouquet',
    sticker: sticker('paut.jpg'),
    stickerAlt: 'Gadis Jangok banner and craft table in a garden at PAUT',
    title: 'PAUT',
    story: highlight('18271842433293921'),
  },
  {
    art: 'batik',
    alt: 'Batik cloth being painted',
    title: 'Yan Beach Cafe',
    story: highlight('18084062384567033'),
  },
  {
    art: 'makers',
    alt: 'Women making things together at a long table',
    title: 'Big Bad Wolf Books III',
    story: highlight('18093619664229190'),
  },
  {
    art: 'zine',
    alt: 'Folded zine and scissors',
    sticker: sticker('bbw-ii.jpg'),
    stickerAlt: 'Orange Big Bad Wolf Books balloon beside the Gadis Jangok banner',
    title: 'Big Bad Wolf Books II',
    story: highlight('17920009188355175'),
  },
  {
    art: 'crochet',
    alt: 'Crochet squares and a ball of yarn',
    sticker: sticker('bbw.jpg'),
    stickerAlt: 'Gadis Jangok table with a crochet cover at Big Bad Wolf Books',
    title: 'Big Bad Wolf Books',
    story: highlight('18116382121739311'),
  },
  {
    art: 'jar',
    alt: 'Paper flowers in a jar',
    sticker: sticker('cokko.jpg'),
    stickerAlt: 'Cokko sign above colourful Gadis Jangok letters at night',
    title: 'Cokko',
    story: highlight('18119589634631232'),
  },
]
