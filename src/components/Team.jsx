import { team, teamPost } from '../data/team.js'
import { C, Flower } from './art/paper.jsx'
import SmartImage from './SmartImage.jsx'

const PINS = [[C.hot, C.yellow], [C.teal, C.paper], [C.orange, C.hot], [C.plum, C.yellow]]

export default function Team() {
  if (!team.length) return null

  return (
    <div className="container team">
      <div className="split-head reveal">
        <h2 className="title title-sm">Meet <em>the team</em></h2>
        <p className="lead">
          The faces behind Gadis Jangok, and the creatives who make it all happen.{' '}
          <a className="link" href={teamPost} target="_blank" rel="noreferrer">See the post</a>
        </p>
      </div>
      <ul className="team-grid">
        {team.map((m, i) => (
          <li className="team-card reveal" key={m.name}>
            <svg className="team-pin" viewBox="-50 -50 100 106" aria-hidden="true">
              <Flower r={44} n={5 + (i % 4)} fill={PINS[i % 4][0]} eye={PINS[i % 4][1]} seed={i + 3} />
            </svg>
            <div className="team-img"><SmartImage src={m.img} alt={m.alt} art="makers" /></div>
            <h3>{m.name}</h3>
          </li>
        ))}
      </ul>
    </div>
  )
}
