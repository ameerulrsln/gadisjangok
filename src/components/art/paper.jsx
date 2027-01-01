// Cut-paper shape kit. Every illustration on the site is built from these.
// Shapes wobble by a seed, so they look hand-cut but render the same each time.

export const C = {
  ink: '#3B1230',
  paper: '#FFF8EA',
  white: '#FFFFFF',
  hot: '#CF1458',
  pink: '#FF4A86',
  blush: '#FFA9C4',
  coral: '#EE7470',
  orange: '#FFA21F',
  yellow: '#FFD34D',
  olive: '#A7B53A',
  leaf: '#4E8F57',
  teal: '#16A394',
  aqua: '#93DBD7',
  sky: '#9DBFDD',
  lilac: '#DDB2E6',
  plum: '#7A3E8E',
  wood: '#D9A066',
}

export const SHADOW = 'rgba(59,18,48,.17)'
const PI2 = Math.PI * 2
const f = (n) => Math.round(n * 10) / 10

function seeded(seed) {
  let s = (seed * 9301 + 49297) % 233280
  return () => (s = (s * 9301 + 49297) % 233280) / 233280
}

export function flowerPath(r, n = 6, seed = 1) {
  const rnd = seeded(seed)
  const valley = r * 0.6
  const half = Math.PI / n
  const c = valley * Math.sin(half)
  const at = (a) => `${f(valley * Math.cos(a))} ${f(valley * Math.sin(a))}`
  let d = `M${at(-half)}`
  for (let i = 0; i < n; i++) {
    const h = r * (0.93 + rnd() * 0.14) - valley * Math.cos(half)
    const R = f((c * c + h * h) / (2 * h))
    d += `A${R} ${R} 0 ${h > R ? 1 : 0} 1 ${at((2 * i + 1) * half)}`
  }
  return `${d}Z`
}

export function starPath(r, n = 5, inner = 0.5, seed = 1) {
  const rnd = seeded(seed)
  const pts = []
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * PI2 - Math.PI / 2
    const q = (i % 2 ? r * inner : r) * (0.92 + rnd() * 0.16)
    pts.push(`${f(q * Math.cos(a))} ${f(q * Math.sin(a))}`)
  }
  return `M${pts.join('L')}Z`
}

/** A rectangle with slightly uneven scissor edges. */
export function cutRect(x, y, w, h, seed = 1, j = 3) {
  const rnd = seeded(seed)
  const k = () => (rnd() - 0.5) * 2 * j
  const p = [
    [x, y], [x + w * 0.38, y], [x + w * 0.72, y], [x + w, y],
    [x + w, y + h * 0.45], [x + w, y + h], [x + w * 0.6, y + h],
    [x + w * 0.25, y + h], [x, y + h], [x, y + h * 0.55],
  ]
  return `M${p.map(([a, b]) => `${f(a + k())} ${f(b + k())}`).join('L')}Z`
}

/** Any path laid on the page with its own little shadow. */
export function Cut({ d, fill, x = 0, y = 0, rot = 0, lift = 4, children, ...rest }) {
  const t = (dx, dy) => `translate(${f(x + dx)} ${f(y + dy)}) rotate(${rot})`
  return (
    <g {...rest}>
      {lift > 0 && <path d={d} fill={SHADOW} transform={t(lift * 0.7, lift)} />}
      <g transform={t(0, 0)}>
        <path d={d} fill={fill} />
        {children}
      </g>
    </g>
  )
}

export function Flower({ x = 0, y = 0, r = 30, n = 6, fill = C.pink, eye = C.yellow, rot = 0, seed = 1, lift, layer }) {
  return (
    <Cut d={flowerPath(r, n, seed)} fill={fill} x={x} y={y} rot={rot} lift={lift ?? Math.max(2, r * 0.1)}>
      {layer && <path d={flowerPath(r * 0.66, n, seed + 3)} fill={layer} transform={`rotate(${180 / n})`} />}
      <path d={flowerPath(r * 0.3, 9, seed + 5)} fill={eye} />
    </Cut>
  )
}

export const Star = ({ x, y, r = 20, n = 5, inner = 0.5, fill = C.yellow, rot = 0, seed = 1, lift = 3 }) => (
  <Cut d={starPath(r, n, inner, seed)} fill={fill} x={x} y={y} rot={rot} lift={lift} />
)

export const Leaf = ({ x, y, r = 30, rot = 0, fill = C.leaf, lift = 3 }) => (
  <Cut d={`M0 0C${r * 0.4} ${-r * 0.55} ${r * 1.2} ${-r * 0.5} ${r * 1.7} 0C${r * 1.2} ${r * 0.5} ${r * 0.4} ${r * 0.55} 0 0Z`} fill={fill} x={x} y={y} rot={rot} lift={lift}>
    <path d={`M${r * 0.2} 0H${r * 1.35}`} stroke={C.ink} strokeOpacity=".22" strokeWidth="2" strokeLinecap="round" />
  </Cut>
)

export function Crown({ x, y, w = 70, fill = C.yellow, rot = 0, gems = [C.pink, C.aqua, C.orange], lift = 3 }) {
  const h = w * 0.5
  const d = `M${-w * 0.44} 0L${-w * 0.56} ${-h * 0.92}L${-w * 0.25} ${-h * 0.46}L0 ${-h * 1.15}L${w * 0.25} ${-h * 0.46}L${w * 0.56} ${-h * 0.92}L${w * 0.44} 0Q0 ${h * 0.2} ${-w * 0.44} 0Z`
  return (
    <Cut d={d} fill={fill} x={x} y={y} rot={rot} lift={lift}>
      <circle cx={-w * 0.56} cy={-h * 0.96} r={w * 0.085} fill={gems[0]} />
      <circle cx="0" cy={-h * 1.2} r={w * 0.1} fill={gems[1]} />
      <circle cx={w * 0.56} cy={-h * 0.96} r={w * 0.085} fill={gems[2]} />
      <path d={flowerPath(w * 0.13, 6, 4)} fill={gems[0]} transform={`translate(0 ${-h * 0.3})`} />
      <circle cx="0" cy={-h * 0.3} r={w * 0.045} fill={C.paper} />
    </Cut>
  )
}

/** Fabric strips tied along a sagging string. */
export function Ribbons({ x1, x2, y = 0, sag = 30, n = 20, len = 60, w = 13, seed = 1, colors }) {
  const rnd = seeded(seed)
  const set = colors || [C.pink, C.yellow, C.aqua, C.orange, C.lilac, C.olive, C.coral, C.white]
  return (
    <g>
      <path d={`M${x1} ${y}Q${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`} fill="none" stroke={C.ink} strokeWidth="2.5" />
      {Array.from({ length: n }, (_, i) => {
        const t = (i + 0.5) / n
        const px = x1 + (x2 - x1) * t
        const py = y + 4 * sag * t * (1 - t)
        const l = len * (0.55 + rnd() * 0.6)
        const b = (rnd() - 0.5) * 12
        const d = `M${-w / 2} -3L${w / 2} -3Q${w / 2 + b} ${f(l / 2)} ${f(w / 2 + b * 0.4)} ${f(l)}L${f(b * 0.4)} ${f(l - 7)}L${f(-w / 2 + b * 0.4)} ${f(l + 2)}Q${-w / 2 + b} ${f(l / 2)} ${-w / 2} -3Z`
        return <Cut key={i} d={d} fill={set[Math.floor(rnd() * set.length)]} x={px} y={py} lift={2} />
      })}
    </g>
  )
}

/** One crochet granny square, `s` wide. */
export const Granny = ({ x, y, s = 60, a = C.pink, b = C.yellow, c = C.aqua, d = C.white }) => (
  <g transform={`translate(${f(x)} ${f(y)})`}>
    <rect width={s} height={s} fill={a} />
    <rect x={s * 0.07} y={s * 0.07} width={s * 0.86} height={s * 0.86} fill="none" stroke={C.paper} strokeWidth={s * 0.035} strokeDasharray={`${s * 0.07} ${s * 0.05}`} />
    <rect x={s * 0.18} y={s * 0.18} width={s * 0.64} height={s * 0.64} rx={s * 0.09} fill={b} />
    <g transform={`translate(${s / 2} ${s / 2})`}>
      <path d={flowerPath(s * 0.25, 8, 2)} fill={c} />
      <circle r={s * 0.08} fill={d} />
    </g>
  </g>
)

const GRANNY_SETS = [
  [C.pink, C.yellow, C.aqua, C.hot],
  [C.olive, C.paper, C.coral, C.yellow],
  [C.orange, C.aqua, C.hot, C.paper],
  [C.lilac, C.plum, C.yellow, C.pink],
  [C.teal, C.blush, C.orange, C.paper],
]

export function GrannyCloth({ x = 0, y = 0, cols, rows, s = 60 }) {
  const out = []
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const [a, b, k, d] = GRANNY_SETS[(c * 2 + r * 3) % GRANNY_SETS.length]
      out.push(<Granny key={`${r}-${c}`} x={x + c * s} y={y + r * s} s={s} a={a} b={b} c={k} d={d} />)
    }
  return <g>{out}</g>
}

/** Dye cup seen from above. */
export const DyeCup = ({ x, y, r = 30, dye = C.pink }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={r * 0.12} cy={r * 0.18} r={r} fill={SHADOW} />
    <circle r={r} fill={C.white} />
    <circle r={r * 0.8} fill={dye} />
    <path d={`M${-r * 0.5} ${-r * 0.2}A${r * 0.54} ${r * 0.54} 0 0 1 ${-r * 0.05} ${-r * 0.52}`} fill="none" stroke={C.white} strokeOpacity=".7" strokeWidth={r * 0.12} strokeLinecap="round" />
  </g>
)

/** Dye cup seen from the side, standing on a table. */
export const SideCup = ({ x, y, h = 40, dye = C.pink, brush }) => (
  <g transform={`translate(${x} ${y})`}>
    {brush && <path d={`M4 ${-h * 0.5}L16 ${-h * 1.9}`} stroke={brush} strokeWidth="6" strokeLinecap="round" />}
    <path d={`M${-h * 0.42} ${-h}L${-h * 0.32} 0H${h * 0.32}L${h * 0.42} ${-h}Z`} fill={C.white} fillOpacity=".85" />
    <path d={`M${-h * 0.385} ${-h * 0.66}L${-h * 0.32} 0H${h * 0.32}L${h * 0.385} ${-h * 0.66}Z`} fill={dye} />
  </g>
)

export const Brush = ({ x, y, rot = 0, tip = C.pink, len = 130, handle = C.orange }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d={`M-5 -26L-3 ${-len}Q0 ${-len - 8} 3 ${-len}L5 -26Z`} fill={handle} />
    <rect x="-7" y="-36" width="14" height="16" rx="2" fill={C.sky} />
    <path d="M-7 -21Q-10 -8 0 3Q10 -8 7 -21Z" fill={tip} />
  </g>
)

export const Scissors = ({ x, y, rot = 0, s = 1, fill = C.pink }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <g transform="translate(4 6)" opacity=".17">
      <path d="M-4 0L-20 -96L-2 -84L8 0ZM4 0L20 -96L2 -84L-8 0Z" fill={C.ink} />
    </g>
    <path d="M-8 4L14 -96Q20 -92 20 -84L8 6Z" fill="#DDE6EC" />
    <path d="M8 4L-14 -96Q-20 -92 -20 -84L-8 6Z" fill="#F4F8FA" />
    <circle cx="-17" cy="27" r="17" fill="none" stroke={fill} strokeWidth="10" />
    <circle cx="17" cy="27" r="17" fill="none" stroke={fill} strokeWidth="10" />
    <circle r="4" fill={C.ink} />
  </g>
)

/* ---------- Makers ---------- */

const SKIN = ['#EDBB97', '#D99C74', '#C78659', '#F3CBAB']

function Face({ skin, mood = 'smile', glasses }) {
  return (
    <g>
      <ellipse cx="0" cy="-88" rx="31" ry="35" fill={skin} />
      <circle cx="-17" cy="-76" r="7" fill={C.pink} opacity=".38" />
      <circle cx="17" cy="-76" r="7" fill={C.pink} opacity=".38" />
      <g stroke={C.ink} strokeWidth="2.8" strokeLinecap="round" fill="none">
        <path d="M-19 -103Q-13 -108 -7 -104M7 -104Q13 -108 19 -103" />
        {mood === 'happy' ? (
          <path d="M-18 -89Q-13 -95 -8 -89M8 -89Q13 -95 18 -89" />
        ) : (
          <g fill={C.ink} stroke="none"><circle cx="-12" cy="-90" r="3.6" /><circle cx="12" cy="-90" r="3.6" /></g>
        )}
        {mood === 'happy' ? (
          <path d="M-9 -72Q0 -60 9 -72Z" fill={C.hot} strokeWidth="2" />
        ) : (
          <path d="M-8 -71Q0 -63 8 -71" />
        )}
        {glasses && <g strokeWidth="2.4"><circle cx="-12" cy="-90" r="10" /><circle cx="12" cy="-90" r="10" /><path d="M-2 -90H2" /></g>}
      </g>
    </g>
  )
}

/** A maker from the shoulders up, in tudung and paper crown. (0,0) is the collar. */
export function Maker({ x, y, s = 1, top = C.pink, motif = C.yellow, scarf = C.aqua, fold = C.teal, crown = C.yellow, skin = 0, mood, glasses, tilt = 0, seed = 1 }) {
  const dots = [[-48, 40], [-24, 62], [44, 36], [22, 64], [-56, 84], [56, 82], [0, 92]]
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-84 150C-88 50 -74 2 -34 -18H34C74 2 88 50 84 150Z" fill={top} />
      {dots.map(([a, b], i) => <path key={i} d={flowerPath(9, 5, seed + i)} fill={motif} transform={`translate(${a} ${b})`} />)}
      <g transform={`rotate(${tilt} 0 -40)`}>
        <path d="M-47 -92C-58 -44 -58 -14 -38 6C-16 26 18 26 40 4C58 -14 58 -46 47 -92C44 -128 24 -146 0 -146C-24 -146 -44 -128 -47 -92Z" fill={scarf} />
        <path d="M-32 -60C-22 -30 14 -26 34 -62M-44 -30C-18 0 22 2 46 -28" fill="none" stroke={fold} strokeWidth="4" strokeLinecap="round" opacity=".75" />
        <Face skin={SKIN[skin]} mood={mood} glasses={glasses} />
        <Crown x={0} y={-130} w={66} fill={crown} gems={[motif, top, scarf]} lift={0} />
      </g>
    </g>
  )
}

/** Sleeve and hand. Points are [shoulder, elbow, hand]. */
export function Arm({ p, top, skin = 0, w = 32 }) {
  const [[a, b], [c, d], [e, g]] = p
  return (
    <g>
      <circle cx={e} cy={g} r={w * 0.42} fill={SKIN[skin]} />
      <path d={`M${a} ${b}Q${c} ${d} ${f(c + (e - c) * 0.78)} ${f(d + (g - d) * 0.78)}`} fill="none" stroke={top} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${a} ${b}Q${c} ${d} ${f(c + (e - c) * 0.78)} ${f(d + (g - d) * 0.78)}`} fill="none" stroke={C.ink} strokeOpacity=".07" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
