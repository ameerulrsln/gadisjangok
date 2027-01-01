import SmartImage from './SmartImage.jsx'

/** Collaborators pegged up like drying prints. Hidden until there are real ones. */
export default function Collab({ slides }) {
  if (!slides.length) return null

  return (
    <section id="collab" className="collab">
      <div className="container">
        <h2 className="title reveal">People we've <em>made with</em></h2>
        <ul className="peg-line">
          {slides.map((s, i) => (
            <li className="peg-card reveal" key={`${s.title}-${i}`}>
              <div className="peg-img"><SmartImage src={s.img} alt={s.alt} art={s.art} /></div>
              <h3>{s.title}</h3>
              {s.sub && <p>{s.sub}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
