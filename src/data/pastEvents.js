// PAST EVENTS section (#contact → "Past Events")
// Images live in: public/images/events/past/
//
// When an event in upcomingEvents.js has happened, move its block here and
// re-point img() at a photo in the past-events folder.

import { img, PLACEHOLDER } from './images.js'

export const pastEvents = [
  {
    bg: PLACEHOLDER.cream,
    img: img('pastEvents', 'pink-valley-2026.jpg'),
    alt: 'Illustrated Pink Valley poster with two women chatting and a "Beat cancer" polaroid',
    date: '23–25 October 2026 · 3PM–12AM',
    title: 'Pink Valley: Breast Cancer Awareness',
    loc: 'Valley Parking, PB Square',
  },
  {
    bg: PLACEHOLDER.sky,
    img: img('pastEvents', 'mixue-by-the-beach-2026.jpg'),
    alt: 'Red crown-shaped window at Mixue with paper flowers on the wall',
    date: '2–3 October 2026 · 3PM–10PM',
    title: 'Mixue by the Beach Grand Opening',
    loc: 'Mixue by the Beach',
  },
  {
    bg: PLACEHOLDER.peach,
    img: img('pastEvents', 'past-3.jpg'),
    alt: 'Photo from a past event',
    date: '📅 Past Date',
    title: 'Event Name Here',
    loc: '📍 Venue Name',
  },
]
