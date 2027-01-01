// ABOUT section (#about)
// Image lives in: public/images/about/
//
// The `art` illustration shows until a photo is added.
// `stat` is the small label on the picture, confirmed by the team in January 2027.
// Set it to null to hide it.

import { img } from './images.js'

export const about = {
  img: img('about', 'about.jpg'),
  alt: 'Gadis Jangok makers at a workshop',
  art: 'hut',
  stat: { number: '500+', label: 'happy makers' },
  facts: ['Est. 2025', 'Terengganu based', 'Women-led', 'Beginner-friendly'],
}
