// Illustrated scenes, drawn from Gadis Jangok's own sessions: the dye cups and
// shared cloth, folded zines, paper flowers, crochet covers and the beach hut.
import { Arm, Brush, C, Crown, Cut, cutRect, DyeCup, Flower, flowerPath, GrannyCloth, Leaf, Maker, Ribbons, Scissors, SHADOW, SideCup, Star } from './paper.jsx'

function Scene({ w, h, label, bg, fit = 'xMidYMid slice', className = '', children }) {
  return (
    <svg className={`scene ${className}`} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio={fit} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {bg && <rect width={w} height={h} fill={bg} />}
      {children}
    </svg>
  )
}

/* Batik motif: dyed petals inside a wax line, or just the line if unpainted. */
function Wax({ x, y, r, n = 5, dye, rot = 0, seed = 1, line = '#B9783F' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} strokeLinejoin="round">
      <path d={flowerPath(r, n, seed)} fill={dye || 'none'} stroke={line} strokeWidth="3.5" />
      {Array.from({ length: n }, (_, i) => (
        <path key={i} d={`M${r * 0.24} 0Q${r * 0.5} ${r * 0.08} ${r * 0.72} 0`} transform={`rotate(${(360 / n) * i})`} fill="none" stroke={dye ? C.paper : line} strokeWidth="2.5" strokeLinecap="round" />
      ))}
      <circle r={r * 0.17} fill={dye ? C.yellow : 'none'} stroke={line} strokeWidth="3" />
    </g>
  )
}

const WaxLeaf = ({ x, y, r = 30, rot = 0, dye }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d={`M0 0C${r * 0.4} ${-r * 0.55} ${r * 1.2} ${-r * 0.5} ${r * 1.7} 0C${r * 1.2} ${r * 0.5} ${r * 0.4} ${r * 0.55} 0 0Z`} fill={dye || 'none'} stroke="#B9783F" strokeWidth="3.5" />
    <path d={`M${r * 0.2} 0H${r * 1.3}`} stroke={dye ? C.paper : '#B9783F'} strokeWidth="2.5" strokeLinecap="round" />
  </g>
)

export const BatikTable = ({ label }) => (
  <Scene w={640} h={440} bg={C.blush} label={label}>
    <path d="M-20 70C120 20 180 120 340 60S560 20 680 90M-20 400C140 350 220 450 380 400S600 380 680 430" fill="none" stroke={C.pink} strokeOpacity=".35" strokeWidth="16" strokeLinecap="round" />
    <g transform="rotate(-4 270 220)">
      <Cut d={cutRect(38, 42, 440, 350, 3)} fill={C.wood} lift={8} />
      <path d={cutRect(56, 60, 404, 314, 5)} fill={C.white} />
      <path d="M90 350C130 260 120 190 190 130M190 130C240 200 300 220 400 170M250 350C270 300 330 280 420 300" fill="none" stroke="#B9783F" strokeWidth="3.5" strokeLinecap="round" />
      <WaxLeaf x={118} y={262} r={30} rot={-150} dye={C.olive} />
      <WaxLeaf x={134} y={222} r={30} rot={-10} dye={C.leaf} />
      <WaxLeaf x={268} y={205} r={28} rot={60} />
      <WaxLeaf x={330} y={290} r={28} rot={-70} />
      <WaxLeaf x={366} y={290} r={24} rot={40} />
      <Wax x={178} y={126} r={62} dye={C.pink} seed={2} rot={10} />
      <Wax x={116} y={328} r={38} dye={C.orange} seed={4} />
      <Wax x={232} y={318} r={46} dye={C.aqua} seed={6} rot={20} />
      <Wax x={350} y={152} r={60} seed={8} rot={30} />
      <path d="M350 152m10 -12a34 34 0 0 1 42 -22a30 30 0 0 1 -12 40Z" fill={C.lilac} />
      <Wax x={414} y={312} r={36} seed={9} />
      <circle cx="292" cy="106" r="7" fill={C.yellow} /><circle cx="306" cy="250" r="6" fill={C.pink} /><circle cx="76" cy="200" r="6" fill={C.aqua} />
    </g>
    <DyeCup x={548} y={92} r={40} dye={C.plum} />
    <DyeCup x={584} y={182} r={34} dye={C.orange} />
    <DyeCup x={512} y={166} r={30} dye={C.teal} />
    <Arm p={[[690, 470], [560, 390], [462, 256]]} top={C.yellow} skin={1} w={62} />
    <Brush x={398} y={150} rot={146} tip={C.lilac} handle={C.hot} len={132} />
    <circle cx="466" cy="244" r="15" fill="#D99C74" />
    <Flower x={572} y={400} r={22} fill={C.coral} eye={C.paper} seed={3} lift={0} />
    <Flower x={616} y={352} r={16} fill={C.hot} eye={C.paper} seed={7} lift={0} />
  </Scene>
)

const Lines = ({ x, y, w = 60, n = 4, color = C.ink }) => (
  <path d={Array.from({ length: n }, (_, i) => `M${x} ${y + i * 12}H${x + w * (i === n - 1 ? 0.55 : 1 - (i % 2) * 0.12)}`).join('')} stroke={color} strokeWidth="4" strokeLinecap="round" opacity=".6" />
)

export const ZineTable = ({ label }) => (
  <Scene w={640} h={440} bg={C.yellow} label={label}>
    <Cut d={cutRect(-20, 300, 210, 180, 4)} fill={C.orange} rot={-8} lift={0} />
    <Cut d={cutRect(470, -30, 220, 150, 6)} fill={C.coral} rot={6} lift={0} />
    <path d="M62 372L180 344L300 372L420 344L540 372L566 388L420 366L300 396L180 366L70 396Z" fill={SHADOW} />
    <path d="M60 120L180 92V348L60 376Z" fill={C.paper} />
    <path d="M180 92L300 120V376L180 348Z" fill={C.aqua} />
    <path d="M300 120L420 92V348L300 376Z" fill={C.blush} />
    <path d="M420 92L540 120V376L420 348Z" fill={C.paper} />
    <path d="M180 92L300 120V376L180 348ZM420 92L540 120V376L420 348Z" fill={C.ink} opacity=".07" />
    <g transform="skewY(-13)">
      <Crown x={120} y={222} w={66} fill={C.hot} gems={[C.yellow, C.aqua, C.orange]} lift={0} />
      <Flower x={92} y={276} r={18} fill={C.orange} seed={2} lift={0} /><Flower x={138} y={282} r={22} fill={C.pink} seed={5} lift={0} />
      <Lines x={82} y={324} w={74} />
      <g transform="translate(240 56)">
        <Flower x={120} y={186} r={36} n={7} fill={C.hot} eye={C.yellow} layer={C.coral} seed={8} lift={0} />
        <rect x="78" y="240" width="84" height="42" fill={C.yellow} /><path d="M86 250H154M86 262H154M86 274H130" stroke={C.ink} strokeWidth="4" opacity=".55" />
        <Star x={92} y={314} r={14} fill={C.teal} /><Star x={126} y={320} r={18} n={7} fill={C.orange} /><Star x={156} y={308} r={10} fill={C.hot} />
      </g>
    </g>
    <g transform="skewY(13)">
      <Star x={240} y={118} r={32} n={8} inner={0.6} fill={C.yellow} lift={0} seed={4} />
      <circle cx="240" cy="118" r="11" fill={C.hot} />
      <Lines x={204} y={172} w={72} n={3} />
      <rect x="202" y="216" width="34" height="48" fill={C.hot} /><rect x="242" y="216" width="36" height="48" fill={C.olive} /><Flower x={240} y={240} r={20} fill={C.paper} eye={C.orange} seed={6} lift={0} />
      <path d="M440 46c10 -16 24 -16 34 0s24 16 34 0M440 66c10 -16 24 -16 34 0s24 16 34 0" fill="none" stroke={C.teal} strokeWidth="6" strokeLinecap="round" />
      <path d="M480 156C440 128 448 92 470 98C478 100 480 108 480 112C480 108 484 100 492 98C514 92 522 128 480 156Z" fill={C.pink} />
      <Lines x={446} y={184} w={70} n={4} />
    </g>
    <Scissors x={572} y={336} rot={-30} s={0.95} fill={C.hot} />
    <g transform="translate(96 62)"><circle cx="4" cy="6" r="34" fill={SHADOW} /><circle r="34" fill={C.lilac} /><circle r="25" fill={C.plum} opacity=".35" /><circle r="17" fill={C.yellow} /><path d="M30 14L70 34L60 48L22 28Z" fill={C.lilac} /></g>
    <Cut d="M0 0L42 -14L36 26Z" fill={C.teal} x={356} y={36} rot={12} lift={3} /><Cut d="M0 0L30 6L10 30Z" fill={C.hot} x={286} y={44} lift={3} />
    <Cut d={cutRect(0, 0, 30, 24, 8, 4)} fill={C.aqua} x={250} y={408} rot={18} lift={3} /><Cut d="M0 0L26 -18L34 14Z" fill={C.pink} x={428} y={414} lift={3} />
  </Scene>
)

const Bunch = ({ x = 0, y = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <Leaf x={-60} y={-10} r={52} rot={-158} fill={C.leaf} /><Leaf x={60} y={-16} r={54} rot={-20} fill={C.olive} />
    <Leaf x={-34} y={-70} r={50} rot={-120} fill={C.olive} /><Leaf x={34} y={-74} r={50} rot={-58} fill={C.leaf} />
    <Flower x={-96} y={-62} r={46} n={6} fill={C.orange} layer={C.yellow} eye={C.hot} seed={3} />
    <Flower x={98} y={-58} r={44} n={7} fill={C.lilac} layer={C.paper} eye={C.plum} seed={5} />
    <Flower x={-44} y={-138} r={50} n={7} fill={C.aqua} layer={C.teal} eye={C.yellow} seed={7} />
    <Flower x={56} y={-134} r={48} n={5} fill={C.coral} layer={C.blush} eye={C.hot} seed={9} />
    <Flower x={0} y={-62} r={62} n={8} fill={C.hot} layer={C.pink} eye={C.yellow} seed={11} />
    <Flower x={-60} y={2} r={30} n={6} fill={C.paper} eye={C.orange} seed={13} /><Flower x={62} y={6} r={30} n={6} fill={C.yellow} eye={C.coral} seed={15} />
  </g>
)

export const Bouquet = ({ label }) => (
  <Scene w={640} h={440} bg={C.aqua} label={label}>
    <Cut d={cutRect(-30, 346, 720, 130, 9, 6)} fill={C.teal} lift={0} />
    <Cut d="M-112 0L112 0L30 190L-30 190Z" fill={C.white} x={320} y={226} rot={4} lift={8} />
    <Cut d="M-120 -16L-10 20L-26 196L-40 190Z" fill={C.blush} x={320} y={226} rot={4} lift={0} />
    <Bunch x={320} y={232} />
    <Cut d="M-122 24C-60 62 60 62 122 20L36 192H-36Z" fill={C.pink} x={320} y={226} rot={4} lift={0}>
      {[[-60, 64], [-20, 78], [24, 76], [66, 60], [-34, 108], [6, 112], [40, 104], [-12, 142], [20, 146]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r="5.5" fill={C.paper} />)}
    </Cut>
    <g transform="translate(314 366) rotate(4)"><path d="M0 0C-50 -34 -66 20 0 4C66 20 50 -34 0 0Z" fill={C.yellow} /><path d="M-4 4L-26 52L-8 46L2 8L16 48L32 42L6 2Z" fill={C.yellow} /><circle r="10" fill={C.orange} /></g>
    <Scissors x={110} y={332} rot={-52} s={0.9} fill={C.orange} />
    <Flower x={520} y={378} r={30} n={6} fill={C.pink} seed={21} /><Leaf x={548} y={392} r={28} rot={20} fill={C.olive} />
    <Flower x={88} y={92} r={26} fill={C.yellow} eye={C.hot} seed={23} /><Flower x={556} y={84} r={34} n={7} fill={C.white} eye={C.orange} seed={25} />
    <Star x={170} y={52} r={15} n={7} fill={C.hot} /><Star x={498} y={170} r={12} fill={C.yellow} /><Star x={96} y={200} r={14} fill={C.paper} />
  </Scene>
)

/** Tall: finished batik cloth drying on a line. */
export const BatikPanel = ({ label }) => (
  <Scene w={360} h={560} bg={C.coral} label={label}>
    <Flower x={40} y={470} r={44} fill={C.orange} eye={C.paper} seed={2} lift={0} /><Flower x={330} y={520} r={56} n={7} fill={C.pink} eye={C.yellow} seed={4} lift={0} />
    <path d="M-10 66Q180 96 370 60" fill="none" stroke={C.ink} strokeWidth="4" />
    <Cut d="M52 76Q180 94 308 72L316 470Q270 492 240 470Q206 448 176 474Q140 500 108 474Q76 452 46 478Z" fill={C.olive} lift={9} />
    <path d="M52 76Q180 94 308 72L309 112Q180 134 51 116Z" fill={C.hot} />
    <path d="M62 96l18 -8l18 10l18 -8l18 10l18 -8l18 10l18 -10l18 8l18 -10l18 8l18 -10l18 8" fill="none" stroke={C.yellow} strokeWidth="5" strokeLinejoin="round" />
    {Array.from({ length: 48 }, (_, i) => <circle key={i} cx={74 + (i % 6) * 43 + (Math.floor(i / 6) % 2) * 20} cy={142 + Math.floor(i / 6) * 42} r="3.6" fill={C.paper} />)}
    <path d="M90 462C110 380 84 320 150 262S240 210 236 150" fill="none" stroke={C.paper} strokeWidth="5" />
    <WaxLeaf x={112} y={350} r={34} rot={-30} dye={C.leaf} /><WaxLeaf x={122} y={300} r={34} rot={-170} dye={C.teal} /><WaxLeaf x={206} y={228} r={34} rot={24} dye={C.leaf} /><WaxLeaf x={100} y={424} r={30} rot={10} dye={C.teal} />
    <Wax x={232} y={176} r={54} dye={C.pink} line={C.paper} seed={3} rot={12} /><Wax x={128} y={214} r={42} dye={C.orange} line={C.paper} seed={5} />
    <Wax x={226} y={344} r={62} n={6} dye={C.lilac} line={C.paper} seed={7} /><Wax x={256} y={440} r={28} dye={C.yellow} line={C.paper} seed={9} />
    {[[76, 74, -3], [180, 84, 0], [286, 74, 3]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><rect x="-7" y="-24" width="14" height="46" rx="3" fill={C.wood} /><path d="M-7 -4H7" stroke={C.ink} strokeWidth="3" opacity=".5" /></g>)}
  </Scene>
)

export const Crochet = ({ label }) => (
  <Scene w={400} h={360} bg={C.lilac} label={label}>
    <g transform="rotate(-9 200 180)"><rect x="-46" y="-20" width="360" height="360" fill={SHADOW} /><GrannyCloth x={-54} y={-30} cols={4} rows={4} s={90} /></g>
    <g transform="translate(300 244)">
      <path d="M-20 64C-90 96 -150 30 -210 78" fill="none" stroke={C.hot} strokeWidth="6" strokeLinecap="round" />
      <circle cx="6" cy="9" r="74" fill={SHADOW} /><circle r="74" fill={C.hot} />
      <path d="M-62 -40C-20 -64 40 -50 66 -18M-72 -14C-30 -42 40 -26 72 12M-70 18C-34 -14 30 0 62 40M-54 50C-24 22 16 30 44 60M-30 -66C-52 -20 -50 30 -24 70M6 -74C-22 -24 -18 30 10 73M44 -58C12 -18 18 36 42 60" fill="none" stroke={C.blush} strokeWidth="4.5" strokeLinecap="round" />
    </g>
    <g transform="translate(286 118) rotate(38)"><rect x="-6" y="-100" width="12" height="190" rx="6" fill={C.teal} /><path d="M0 -98c12 -14 -2 -24 -10 -14" fill="none" stroke={C.teal} strokeWidth="8" strokeLinecap="round" /></g>
  </Scene>
)

export const ZineSpread = ({ label }) => (
  <Scene w={640} h={320} bg={C.teal} label={label}>
    <g transform="rotate(-3 320 160)">
      <path d="M78 58Q200 30 322 62Q444 30 566 58V284Q444 258 322 288Q200 258 78 284Z" fill={SHADOW} />
      <path d="M70 46Q192 18 318 50V276Q192 246 70 272Z" fill={C.paper} /><path d="M318 50Q440 18 562 46V272Q440 246 318 276Z" fill={C.white} />
      <path d="M318 50V276" stroke={C.ink} strokeOpacity=".25" strokeWidth="4" />
      <Cut d={cutRect(92, 62, 120, 170, 5, 4)} fill={C.blush} rot={0} lift={3} />
      <svg x="96" y="66" width="112" height="162" viewBox="0 0 112 162"><Maker x={56} y={112} s={0.62} top={C.hot} motif={C.yellow} scarf={C.yellow} fold={C.orange} crown={C.aqua} mood="happy" skin={1} /></svg>
      <Lines x={232} y={84} w={66} n={6} /><Flower x={262} y={196} r={34} n={7} fill={C.orange} eye={C.hot} seed={3} lift={3} />
      <Flower x={392} y={110} r={48} n={8} fill={C.pink} layer={C.hot} eye={C.yellow} seed={5} lift={3} /><Lines x={344} y={188} w={92} n={4} />
      <Cut d={cutRect(458, 62, 84, 74, 7, 4)} fill={C.yellow} rot={0} lift={3} /><path d="M472 112c8 -26 16 -26 24 0s16 26 28 -6" fill="none" stroke={C.hot} strokeWidth="6" strokeLinecap="round" />
      <Star x={482} y={178} r={22} n={7} fill={C.teal} /><Star x={526} y={170} r={15} fill={C.orange} /><Star x={508} y={218} r={18} n={8} inner={0.6} fill={C.lilac} />
      <rect x="196" y="40" width="52" height="18" fill={C.lilac} opacity=".85" transform="rotate(-8 222 49)" /><rect x="520" y="48" width="48" height="17" fill={C.coral} opacity=".85" transform="rotate(24 544 56)" />
    </g>
    <Scissors x={606} y={236} rot={-18} s={0.72} fill={C.yellow} /><Cut d="M0 0L34 -10L26 24Z" fill={C.yellow} x={18} y={48} /><Cut d="M0 0L26 12L4 28Z" fill={C.pink} x={24} y={270} />
  </Scene>
)

export const FlowerJar = ({ label }) => (
  <Scene w={400} h={360} bg={C.orange} label={label}>
    <GrannyCloth x={-20} y={280} cols={5} rows={1} s={90} />
    <g fill="none" strokeWidth="6" strokeLinecap="round"><path d="M196 250C180 190 120 170 104 116" stroke={C.leaf} /><path d="M200 250C200 190 196 140 198 86" stroke={C.olive} /><path d="M204 250C220 190 280 180 298 122" stroke={C.leaf} /><path d="M198 250C186 210 150 210 140 196M204 250C214 214 250 220 262 206" stroke={C.olive} /></g>
    <Flower x={104} y={108} r={46} n={7} fill={C.hot} layer={C.blush} eye={C.yellow} seed={2} /><Flower x={200} y={74} r={52} n={8} fill={C.paper} layer={C.aqua} eye={C.hot} seed={4} /><Flower x={300} y={112} r={46} n={6} fill={C.plum} layer={C.lilac} eye={C.yellow} seed={6} />
    <Flower x={138} y={192} r={28} fill={C.yellow} eye={C.hot} seed={8} /><Flower x={264} y={200} r={30} n={5} fill={C.coral} eye={C.paper} seed={10} />
    <path d="M160 226H240L246 316Q200 330 154 316Z" fill={C.white} fillOpacity=".75" /><path d="M157 262H243L246 316Q200 330 154 316Z" fill={C.aqua} fillOpacity=".8" /><rect x="154" y="218" width="92" height="14" rx="5" fill={C.white} />
  </Scene>
)

/* ---------- Table of makers, used large in the hero and small in the gallery ---------- */

const CREW = [
  { x: 292, top: C.orange, motif: C.paper, scarf: C.lilac, fold: C.plum, crown: C.aqua, skin: 2, mood: 'happy', tilt: -4 },
  { x: 506, top: C.hot, motif: C.yellow, scarf: C.paper, fold: C.blush, crown: C.yellow, skin: 0, mood: 'smile', tilt: 5, glasses: true },
  { x: 720, top: C.olive, motif: C.paper, scarf: C.pink, fold: C.hot, crown: C.orange, skin: 1, mood: 'happy', tilt: -2 },
  { x: 934, top: C.yellow, motif: C.hot, scarf: C.teal, fold: C.aqua, crown: C.blush, skin: 3, mood: 'smile', tilt: 4 },
  { x: 1148, top: C.plum, motif: C.yellow, scarf: C.orange, fold: C.coral, crown: C.paper, skin: 1, mood: 'happy', tilt: 3 },
]

const Hands = ({ i, children }) => <g className="hands" style={{ animationDelay: `${500 + i * 90}ms` }}>{children}</g>

export const MakersTable = ({ label, className, bg }) => (
  <Scene w={1440} h={470} bg={bg} fit="xMidYMax slice" label={label} className={className}>
    {CREW.map((m, i) => (
      <g key={m.x} className="pop" style={{ animationDelay: `${120 + i * 90}ms` }}><Maker {...m} y={278} seed={i + 2} /></g>
    ))}
    <path d="M-20 346H1460V398H-20Z" fill={C.paper} /><path d="M-20 390H1460V402H-20Z" fill={C.ink} opacity=".14" />
    <GrannyCloth x={-30} y={400} cols={22} rows={1} s={70} />

    <g transform="translate(112 366)"><circle cx="5" cy="-24" r="38" fill={SHADOW} /><circle cy="-30" r="38" fill={C.teal} /><path d="M-32 -48C-8 -62 22 -54 34 -36M-37 -32C-14 -48 20 -38 37 -18M-34 -12C-14 -28 18 -18 28 -4M-14 -64C-26 -40 -24 -12 -8 6M10 -67C-4 -40 0 -14 14 5" fill="none" stroke={C.aqua} strokeWidth="3.5" strokeLinecap="round" /><path d="M30 -8C60 14 86 0 108 12" fill="none" stroke={C.teal} strokeWidth="4" strokeLinecap="round" /></g>

    <Hands i={0}>
      <Arm p={[[236, 300], [200, 352], [268, 366]]} top={C.orange} skin={2} /><Arm p={[[348, 300], [404, 300], [388, 232]]} top={C.orange} skin={2} />
      <path d="M389 236L394 200" stroke={C.leaf} strokeWidth="6" strokeLinecap="round" /><Flower x={396} y={178} r={38} n={7} fill={C.hot} layer={C.blush} eye={C.yellow} seed={4} />
      <Flower x={250} y={372} r={20} fill={C.yellow} eye={C.hot} seed={5} lift={2} /><Flower x={318} y={376} r={17} fill={C.aqua} eye={C.paper} seed={6} lift={2} />
    </Hands>

    <path d="M426 356L616 352L634 392L412 394Z" fill={C.white} /><path d="M426 356L616 352L634 392L412 394Z" fill="none" stroke={C.wood} strokeWidth="5" strokeLinejoin="round" />
    <g transform="translate(0 150) scale(1 .6)"><Wax x={466} y={372} r={26} dye={C.pink} seed={2} /><Wax x={524} y={380} r={28} dye={C.aqua} seed={3} /><Wax x={586} y={368} r={25} seed={4} /></g>
    <Hands i={1}><Arm p={[[450, 300], [404, 352], [452, 368]]} top={C.hot} /><Arm p={[[562, 300], [610, 330], [574, 346]]} top={C.hot} /><Brush x={582} y={376} rot={18} tip={C.orange} handle={C.teal} len={96} /></Hands>

    <SideCup x={650} y={384} dye={C.plum} brush={C.orange} /><SideCup x={790} y={386} dye={C.pink} brush={C.teal} /><SideCup x={826} y={380} dye={C.orange} /><SideCup x={400} y={390} h={34} dye={C.teal} />

    <Hands i={2}>
      <Arm p={[[664, 300], [622, 346], [684, 350]]} top={C.olive} skin={1} /><Arm p={[[776, 300], [818, 346], [758, 350]]} top={C.olive} skin={1} />
      <Star x={720} y={350} r={36} n={8} inner={0.62} fill={C.yellow} seed={3} /><Flower x={720} y={350} r={15} fill={C.hot} eye={C.paper} seed={2} lift={0} />
    </Hands>

    <Hands i={3}>
      <path d="M868 322L934 336L1000 322V382L934 396L868 382Z" fill={C.paper} /><path d="M868 322L934 336V396L868 382Z" fill={C.blush} /><path d="M934 336V396" stroke={C.ink} strokeOpacity=".3" strokeWidth="3" />
      <Star x={902} y={358} r={17} n={7} fill={C.teal} lift={0} /><Flower x={966} y={358} r={17} fill={C.hot} seed={7} lift={0} />
      <Arm p={[[878, 300], [838, 348], [872, 358]]} top={C.yellow} skin={3} /><Arm p={[[990, 300], [1030, 348], [998, 358]]} top={C.yellow} skin={3} />
    </Hands>

    <g transform="translate(1060 372)"><circle r="18" fill={C.coral} /><circle r="9" fill={C.paper} /></g>
    <Hands i={4}>
      <Arm p={[[1092, 300], [1040, 296], [1060, 236]]} top={C.plum} skin={1} /><Arm p={[[1204, 300], [1246, 350], [1186, 368]]} top={C.plum} skin={1} />
      <Scissors x={1058} y={212} rot={-14} s={0.56} fill={C.hot} /><Cut d={cutRect(1140, 352, 60, 28, 4, 3)} fill={C.aqua} lift={2} />
    </Hands>

    <g transform="translate(1322 384)">
      <g fill="none" stroke={C.leaf} strokeWidth="6" strokeLinecap="round"><path d="M-4 -60C-10 -110 -46 -120 -52 -150M0 -60C0 -120 4 -140 2 -182M6 -60C14 -110 48 -112 56 -142" /></g>
      <Flower x={-52} y={-152} r={32} n={6} fill={C.pink} layer={C.hot} eye={C.yellow} seed={2} /><Flower x={2} y={-190} r={36} n={8} fill={C.yellow} layer={C.orange} eye={C.hot} seed={3} /><Flower x={58} y={-146} r={32} n={7} fill={C.paper} layer={C.lilac} eye={C.plum} seed={4} />
      <path d="M-34 -74H34L38 0Q0 10 -38 0Z" fill={C.coral} /><path d="M-36 -44l12 -9l12 9l12 -9l12 9l12 -9l12 9" fill="none" stroke={C.paper} strokeWidth="5" strokeLinejoin="round" />
    </g>
  </Scene>
)

/** The seaside hut from the beach pop-ups, with the real logo on its banner. */
export const BeachHut = ({ label }) => (
  <Scene w={560} h={600} bg="#C7EFEB" label={label}>
    <Flower x={452} y={96} r={56} n={10} fill={C.yellow} eye={C.orange} seed={3} lift={0} />
    <path d="M40 118a26 26 0 0 1 44 -20a34 34 0 0 1 62 8a24 24 0 0 1 8 46H52a22 22 0 0 1 -12 -34Z" fill={C.white} />
    <path d="M-10 318H570V410H-10Z" fill={C.teal} />
    <path d="M-10 318q17 -16 34 0t34 0t34 0t34 0t34 0t34 0t34 0t34 0t34 0t34 0t34 0t34 0t34 0t34 0t34 0t34 0t34 0" fill={C.teal} />
    <path d="M10 346q12 -10 24 0t24 0M470 340q12 -10 24 0t24 0M420 366q12 -10 24 0t24 0" fill="none" stroke={C.aqua} strokeWidth="6" strokeLinecap="round" />
    <Cut d="M-20 392Q140 372 300 390T580 384V620H-20Z" fill="#FFE3A6" lift={0} />
    <g><path d="M492 420C486 330 512 270 498 206" fill="none" stroke={C.wood} strokeWidth="20" strokeLinecap="round" /><path d="M484 380l20 -6M486 340l20 -4M494 300l18 -2M498 262l18 2" stroke={C.ink} strokeOpacity=".25" strokeWidth="4" />
      {[[-170, C.leaf], [-140, C.olive], [-100, C.leaf], [-60, C.olive], [-20, C.leaf], [14, C.olive], [168, C.olive]].map(([r, c]) => <Leaf key={r} x={498} y={206} r={60} rot={r} fill={c} lift={2} />)}
      <circle cx="490" cy="216" r="10" fill={C.orange} /><circle cx="508" cy="220" r="10" fill={C.coral} /></g>
    <path d="M62 196h20V500H62ZM246 196h18V470H246ZM416 196h20V500H416Z" fill={C.white} /><path d="M78 196h6V500H78ZM260 196h5V470H260ZM432 196h5V500H432Z" fill={C.ink} opacity=".12" />
    <Cut d="M30 196L70 150H436L470 196Z" fill={C.paper} lift={5} />
    <path d="M84 152L50 194M122 152L94 194M160 152L138 194M198 152L182 194M236 152L226 194M274 152L270 194M312 152L314 194M350 152L358 194M388 152L402 194M424 152L446 194" stroke={C.ink} strokeOpacity=".13" strokeWidth="6" />
    <Cut d="M92 214Q168 226 240 212L236 372Q166 382 96 370Z" fill={C.white} lift={6} /><image href="/gadisjangok.PNG" x="102" y="252" width="128" height="64" />
    <Flower x={104} y={222} r={15} fill={C.hot} seed={2} /><Flower x={228} y={220} r={15} fill={C.orange} eye={C.paper} seed={3} /><Flower x={112} y={352} r={13} fill={C.teal} seed={4} /><Flower x={222} y={354} r={13} fill={C.pink} seed={5} />
    <Ribbons x1={264} x2={416} y={200} sag={14} n={11} len={64} w={12} seed={5} />
    <Maker x={344} y={400} s={0.62} top={C.hot} motif={C.yellow} scarf={C.lilac} fold={C.plum} crown={C.yellow} skin={1} mood="happy" />
    <rect x="270" y="436" width="146" height="12" fill={C.paper} /><GrannyCloth x={270} y={446} cols={4} rows={2} s={36.5} />
    <SideCup x={296} y={438} h={24} dye={C.orange} /><SideCup x={322} y={438} h={24} dye={C.pink} /><Flower x={388} y={426} r={16} fill={C.aqua} eye={C.hot} seed={8} lift={2} />
    <g strokeWidth="6" stroke={C.leaf} strokeLinecap="round"><path d="M150 552V486M40 570V516M506 566V508M456 582V546" /></g>
    <Flower x={150} y={468} r={38} n={7} fill={C.pink} layer={C.blush} eye={C.yellow} seed={6} /><Flower x={40} y={500} r={32} n={6} fill={C.orange} eye={C.paper} seed={7} /><Flower x={506} y={488} r={36} n={8} fill={C.hot} layer={C.coral} eye={C.yellow} seed={9} /><Flower x={456} y={536} r={24} fill={C.lilac} eye={C.plum} seed={10} />
    <Star x={226} y={548} r={22} n={5} fill={C.coral} /><Star x={330} y={562} r={15} n={7} fill={C.teal} /><Star x={92} y={574} r={14} fill={C.yellow} />
  </Scene>
)

export const Letter = ({ label }) => (
  <Scene w={480} h={300} fit="xMidYMid meet" label={label}>
    <Flower x={120} y={92} r={50} n={7} fill={C.pink} layer={C.hot} eye={C.yellow} seed={3} /><Flower x={240} y={58} r={50} n={8} fill={C.yellow} layer={C.orange} eye={C.hot} seed={5} /><Flower x={358} y={94} r={48} n={6} fill={C.lilac} layer={C.paper} eye={C.plum} seed={7} />
    <Leaf x={176} y={110} r={38} rot={-110} fill={C.leaf} /><Leaf x={300} y={110} r={38} rot={-70} fill={C.olive} />
    <Cut d={cutRect(66, 112, 348, 176, 6, 4)} fill={C.coral} lift={7} /><path d="M70 284L206 190M410 284L274 190" stroke={C.ink} strokeOpacity=".15" strokeWidth="4" />
    <Cut d="M66 112L414 112L240 226Z" fill={C.blush} lift={4} /><Flower x={240} y={208} r={30} n={6} fill={C.hot} eye={C.paper} seed={9} />
  </Scene>
)

export const SCENES = { batik: BatikTable, zine: ZineTable, flowers: Bouquet, cloth: BatikPanel, crochet: Crochet, spread: ZineSpread, jar: FlowerJar, makers: (p) => <MakersTable {...p} bg={C.yellow} />, hut: BeachHut }

/** Pick a scene for content that has no `art` of its own, such as rows added in admin. */
export function sceneFor(text = '') {
  if (/batik|paint|dye|lukis/i.test(text)) return 'batik'
  if (/zine|book|collage|paper cut/i.test(text)) return 'zine'
  if (/crochet|yarn|knit|amigurumi|sew/i.test(text)) return 'crochet'
  if (/flower|bloom|bouquet|bunga/i.test(text)) return 'flowers'
  if (/beach|pantai|hut|market|pop.?up/i.test(text)) return 'hut'
  return 'jar'
}
