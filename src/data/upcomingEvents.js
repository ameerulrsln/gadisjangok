// UPCOMING EVENTS section (#events → "Upcoming Events")
// Images live in: public/images/events/upcoming/
//
// To announce a new event: copy a block below, drop its poster into that folder,
// and point img() at the file name. Remove a block to drop the event.
// `date: null` shows "Date coming soon". Write it like '14 June 2026 · 2PM–5PM'.
// When an event has passed, move its block into pastEvents.js.

import { img } from './images.js'

export const upcomingEvents = [
  {
    img: img('upcomingEvents', 'upcoming-1.jpg'),
    art: 'batik',
    alt: 'Batik Painting Session poster',
    date: null,
    title: 'Batik Painting Session',
    loc: 'Kuala Terengganu',
  },
  {
    img: img('upcomingEvents', 'upcoming-2.jpg'),
    art: 'zine',
    alt: 'Zine Making Workshop poster',
    date: null,
    title: 'Zine Making Workshop',
    loc: 'Kuala Terengganu',
  },
  {
    img: img('upcomingEvents', 'upcoming-3.jpg'),
    art: 'flowers',
    alt: 'Flower Making Day poster',
    date: null,
    title: 'Flower Making Day',
    loc: 'Kuala Terengganu',
  },
]
