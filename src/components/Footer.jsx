import { C, Flower, Leaf } from './art/paper.jsx'

const PICKS = [C.pink, C.yellow, C.aqua, C.orange, C.lilac, C.coral, C.paper, C.hot]
const EYES = [C.yellow, C.hot, C.paper, C.plum, C.orange, C.paper, C.coral, C.yellow]

export default function Footer({ links }) {
  return (
    <footer className="site-footer">
      <svg className="footer-garden" viewBox="0 0 1440 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        {Array.from({ length: 25 }, (_, i) => {
          const x = 22 + i * 58
          const r = 26 + ((i * 7) % 5) * 6
          const y = 74 - ((i * 11) % 4) * 7
          return (
            <g key={i}>
              <Leaf x={x + 22} y={128} r={30} rot={i % 2 ? -62 : -118} fill={i % 2 ? C.leaf : C.olive} lift={0} />
              <path d={`M${x} ${y}V136`} stroke={C.leaf} strokeWidth="6" />
              <Flower x={x} y={y} r={r} n={5 + (i % 4)} fill={PICKS[(i * 3) % 8]} eye={EYES[(i * 3) % 8]} seed={i + 2} lift={0} />
            </g>
          )
        })}
      </svg>
      <div className="footer-in">
        <img src="/gadisjangok.PNG" alt="Gadis Jangok" width="936" height="452" loading="lazy" />
        <nav aria-label="Footer">
          {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <p>© 2026 Gadis Jangok, Kuala Terengganu</p>
      </div>
    </footer>
  )
}
