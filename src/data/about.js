// ABOUT section (#about)
// Image lives in: public/images/about/
//
// The `art` illustration shows until a photo is added.
// `stat` adds a small label on the picture. Only use a number you can back up,
// for example: stat: { number: '500+', label: 'happy makers' }

import { img } from './images.js'

export const about = {
  img: img('about', 'about.jpg'),
  alt: 'Gadis Jangok makers at a workshop',
  art: 'hut',
  stat: null,
  facts: ['Est. 2025', 'Terengganu based', 'Women-led', 'Beginner-friendly'],
}
