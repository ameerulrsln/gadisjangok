import { useRef, useState } from 'react'
import { C, flowerPath, Flower, Ribbons } from './art/paper.jsx'
import { MakersTable } from './art/scenes.jsx'

const PAPERS = [
  [C.hot, C.yellow], [C.pink, C.paper], [C.orange, C.hot], [C.yellow, C.coral],
  [C.olive, C.paper], [C.lilac, C.plum], [C.paper, C.orange], [C.coral, C.yellow],
]
const MAX_STUCK = 40

// Already on the wall when the page opens. x and y are % of the hero, and
// `small` is the spot on phones: % across, then px up from the bottom, which keeps
// them beside the buttons. Flowers without one are left off there.
const WALL = [
  { x: 7, y: 30, s: 104, c: 0, n: 7, small: [9, 400] }, { x: 15, y: 49, s: 62, c: 3, n: 6, small: [12, 332] }, { x: 4, y: 53, s: 48, c: 5, n: 5 },
  { x: 92, y: 29, s: 90, c: 2, n: 8, small: [91, 412] }, { x: 84, y: 46, s: 70, c: 1, n: 6, small: [89, 340] }, { x: 96, y: 51, s: 56, c: 4, n: 7 },
]

function Stuck({ x, y, s, c, n, rot = 0, small, fresh }) {
  const [fill, eye] = PAPERS[c % PAPERS.length]
  return (
    <svg className={`stuck ${fresh ? 'stuck-new' : small ? 'stuck-small' : 'stuck-wide'}`} viewBox="-50 -50 100 104" style={{ '--x': `${x}%`, '--y': `${y}%`, ...(small && { '--sx': `${small[0]}%`, '--sy': `${small[1]}px` }), '--r': `${rot}deg`, width: s }} aria-hidden="true">
      <Flower r={44} n={n} fill={fill} eye={eye} seed={Math.round(x + y) + n} />
    </svg>
  )
}

export default function Hero() {
  const [stuck, setStuck] = useState([])
  const btns = useRef(null)

  const stick = (x, y) =>
    setStuck((list) => [
      ...list.slice(1 - MAX_STUCK),
      { id: Date.now() + Math.random(), x, y, s: 44 + Math.random() * 56, c: Math.floor(Math.random() * PAPERS.length), n: 5 + Math.floor(Math.random() * 4), rot: Math.random() * 60 - 30 },
    ])

  function onWallClick(e) {
    if (e.target.closest('a,button')) return
    const box = e.currentTarget.getBoundingClientRect()
    stick(((e.clientX - box.left) / box.width) * 100, ((e.clientY - box.top) / box.height) * 100)
  }

  // The button picks a free spot down either side, clear of the words.
  const stickAnywhere = () => {
    let [inset, top, drop] = [17, 18, 38]
    if (window.matchMedia('(max-width:620px)').matches) {
      // Too narrow beside the words on a phone, so use the space around the buttons.
      const row = btns.current
      const hero = row.closest('section').offsetHeight
      ;[inset, top, drop] = [10, ((row.offsetTop + row.offsetParent.offsetTop) / hero) * 100, (row.offsetHeight / hero) * 100]
    }
    const x = 3 + Math.random() * inset
    stick(Math.random() < 0.5 ? x : 100 - x, top + Math.random() * drop)
  }

  return (
    <section id="home" className="hero" onClick={onWallClick}>
      <svg className="hero-ribbons" viewBox="0 0 1440 150" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <Ribbons x1={-20} x2={490} y={4} sag={24} n={22} len={72} seed={3} />
        <Ribbons x1={490} x2={960} y={4} sag={20} n={20} len={64} seed={8} />
        <Ribbons x1={960} x2={1460} y={4} sag={24} n={22} len={72} seed={14} />
      </svg>
      {WALL.map((w) => <Stuck key={w.x} {...w} />)}
      {stuck.map((w) => <Stuck key={w.id} {...w} fresh />)}

      <div className="hero-content">
        <h1 className="hero-title">
          <span className="strip strip-a">Messy, happy</span> <span className="strip strip-b">creative days</span>
        </h1>
        <p className="hero-sub">
          An art community in Kuala Terengganu for batik painting, zine-making and flower crafting. All
          materials included, no experience needed.
        </p>
        <div className="hero-btns" ref={btns}>
          <a href="#workshops" className="btn btn-main">See the workshops</a>
          <button type="button" className="btn btn-paper" onClick={stickAnywhere}>
            <svg viewBox="-12 -12 24 24" width="22" height="22" aria-hidden="true">
              <path d={flowerPath(11, 6, 2)} fill={C.hot} /><circle r="3.6" fill={C.yellow} />
            </svg>
            Stick a flower
          </button>
        </div>
        <p className="sr-only" role="status">
          {stuck.length ? `${stuck.length} ${stuck.length === 1 ? 'flower' : 'flowers'} on the wall` : ''}
        </p>
      </div>
      <MakersTable className="hero-scene" label="Illustration: five women in tudung and paper crowns painting batik, cutting paper and folding zines at one long table" />
    </section>
  )
}
