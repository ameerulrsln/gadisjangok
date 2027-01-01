import { workshops } from '../data/workshops.js'
import SmartImage from './SmartImage.jsx'
import { useTable } from '../hooks/useContent.js'

export default function Workshops() {
  const rows = useTable('workshops', { fallback: null })
  const list = rows?.length
    ? rows.map((w) => ({ tag: w.tag, img: w.image_url, alt: w.image_alt || w.title, title: w.title, desc: w.description, meta: w.meta || [] }))
    : workshops

  return (
    <section id="workshops" className="workshops">
      <div className="container">
        <div className="split-head reveal">
          <h2 className="title">Our <em>workshops</em></h2>
          <p className="lead">
            Small-group sessions designed to slow down, get messy, and make something you're truly proud of.
          </p>
        </div>
        <div className="workshop-grid">
          {list.map((w, i) => (
            <article className="w-card cut reveal" key={w.title} data-paper={i % 3}>
              <div className="w-img">
                <SmartImage src={w.img} alt={w.alt} art={w.art} />
                {w.tag && <span className="tag">{w.tag}</span>}
              </div>
              <div className="w-body">
                <div>
                  <h3>{w.title}</h3>
                  {w.by && (
                    <p className="w-by">
                      by <a className="link" href={`https://www.instagram.com/${w.by}/`} target="_blank" rel="noreferrer">@{w.by}</a>
                    </p>
                  )}
                </div>
                <p>{w.desc}</p>
                <ul className="w-meta">{w.meta.map((m) => <li key={m}>{m}</li>)}</ul>
                <p className="w-foot">
                  <span>Free or low cost</span>
                  <a href="#events" className="link">See dates</a>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
