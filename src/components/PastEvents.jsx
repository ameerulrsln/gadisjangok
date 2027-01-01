import { useEffect, useRef, useState } from 'react'
import SmartImage from './SmartImage.jsx'

/** Swipeable row of past events. It only moves when the visitor moves it. */
export default function PastEvents({ events }) {
  const track = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: true })

  useEffect(() => {
    const el = track.current
    if (!el) return
    const measure = () =>
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
    measure()
    el.addEventListener('scroll', measure, { passive: true })
    const resized = new ResizeObserver(measure)
    resized.observe(el)
    return () => {
      el.removeEventListener('scroll', measure)
      resized.disconnect()
    }
  }, [events.length])

  if (!events.length) return null

  // Move by however many whole cards fit on screen.
  const move = (dir) => {
    const el = track.current
    const step = el.children.length > 1 ? el.children[1].offsetLeft - el.children[0].offsetLeft : el.clientWidth
    el.scrollBy({ left: dir * step * Math.max(1, Math.floor((el.clientWidth * 0.9) / step)) })
  }

  return (
    <div className="past reveal">
      <div className="past-head">
        <h2 className="title title-sm" id="past-title">Where we've <em>popped up</em></h2>
        {!(edge.start && edge.end) && (
          <div className="past-nav">
            <button type="button" className="btn btn-paper" aria-disabled={edge.start} onClick={() => !edge.start && move(-1)}>Newer</button>
            <button type="button" className="btn btn-paper" aria-disabled={edge.end} onClick={() => !edge.end && move(1)}>Older</button>
          </div>
        )}
      </div>
      <ul className="past-track" ref={track} tabIndex={0} aria-labelledby="past-title">
        {events.map((ev, i) => (
          <li className="past-card" key={`${ev.title}-${i}`}>
            <div className="past-img">
              <SmartImage src={ev.img} alt={ev.alt} art={ev.art} />
              {ev.sticker && <img className="past-sticker" src={ev.sticker} alt={ev.stickerAlt || ''} width="150" height="150" loading="lazy" />}
            </div>
            <h3>{ev.title}</h3>
            {ev.date && <p className="past-date">{ev.date}</p>}
            {ev.loc && <p>{ev.loc}</p>}
            {ev.story && (
              <a className="link" href={ev.story} target="_blank" rel="noreferrer" aria-label={`See the ${ev.title} stories on Instagram`}>
                See the stories
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
