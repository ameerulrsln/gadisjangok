import { about } from '../data/about.js'
import SmartImage from './SmartImage.jsx'
import Team from './Team.jsx'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about-grid">
        <div className="about-frame reveal">
          <div className="about-pic cut"><SmartImage src={about.img} alt={about.alt} art={about.art} /></div>
          {about.stat && (
            <p className="about-stat cut"><strong>{about.stat.number}</strong> {about.stat.label}</p>
          )}
        </div>
        <div className="about-text reveal">
          <h2 className="title">Born from a <em>love of making</em></h2>
          <p className="lead">
            Gadis Jangok started as a small creative gathering among friends who simply wanted to make
            pretty things together. What began in a cozy corner has grown into a warm community of makers
            across Malaysia.
          </p>
          <blockquote>We believe every woman holds an artist within. She just needs the right space to bloom.</blockquote>
          <p className="lead">
            Our workshops are welcoming, unhurried and full of laughter. All materials are provided. No
            experience required, just a willing heart.
          </p>
          <ul className="facts">
            {about.facts.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </div>
      </div>
      <Team />
    </section>
  )
}
