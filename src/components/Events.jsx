import { upcomingEvents } from '../data/upcomingEvents.js'
import { pastEvents } from '../data/pastEvents.js'
import { social } from '../data/site.js'
import SmartImage from './SmartImage.jsx'
import { useTable } from '../hooks/useContent.js'

// Map a DB row to the shape used below.
const fromDb = (ev) => ({
  img: ev.image_url,
  alt: ev.image_alt || ev.title,
  date: ev.event_date,
  title: ev.title,
  loc: ev.location,
})

export default function Events() {
  const rows = useTable('events', { fallback: null })
  const hasDb = rows?.length > 0
  const upcoming = hasDb ? rows.filter((e) => e.kind === 'upcoming').map(fromDb) : upcomingEvents
  const past = hasDb ? rows.filter((e) => e.kind === 'past').map(fromDb) : pastEvents

  return (
    <section id="events" className="events">
      <div className="container">
        <h2 className="title reveal">Upcoming <em>events</em></h2>
        {upcoming.length ? (
          <ul className="up-list">
            {upcoming.map((ev, i) => (
              <li className="up-row cut reveal" key={`${ev.title}-${i}`}>
                <div className="up-img"><SmartImage src={ev.img} alt={ev.alt} art={ev.art} /></div>
                <div className="up-main">
                  <h3>{ev.title}</h3>
                  {ev.loc && <p>{ev.loc}</p>}
                </div>
                <p className="up-date">{ev.date || 'Date coming soon'}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="lead reveal">Nothing on the calendar yet. New dates go up on Instagram first.</p>
        )}
        <p className="up-note reveal">
          Want to know when a date is set?{' '}
          <a className="link" href={social.instagram} target="_blank" rel="noreferrer">Follow @gadisjangok</a>
        </p>

        {past.length > 0 && (
          <>
            <h2 className="title title-sm reveal">Where we've <em>popped up</em></h2>
            <div className="past-grid">
              {past.map((ev, i) => (
                <article className="past-card reveal" key={`${ev.title}-${i}`}>
                  <div className="past-img"><SmartImage src={ev.img} alt={ev.alt} art={ev.art} /></div>
                  <h3>{ev.title}</h3>
                  <p>{ev.date}</p>
                  <p>{ev.loc}</p>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
