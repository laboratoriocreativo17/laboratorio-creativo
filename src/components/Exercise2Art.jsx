import { useId } from 'react'

/* Ilustraciones del ejercicio 2. Cada paso agrega una capa al dibujo
   (step = 0..4). Todo es SVG hecho a mano, sin imágenes externas. */

const PAPER = '#fffdf9'
const PENCIL = '#8b8697'

function Defs({ id }) {
  return (
    <>
      <filter id={`p-${id}`} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="2" result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.42  0 0 0 0 0.38  0 0 0 0.06 0" result="t" />
        <feComposite in="t" in2="SourceGraphic" operator="in" result="tex" />
        <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="tex" /></feMerge>
      </filter>
      <filter id={`g-${id}`} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4" result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.05" result="a" />
        <feComposite in="SourceGraphic" in2="a" operator="in" />
      </filter>
      <filter id={`w-${id}`} x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id={`s-${id}`} x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.42" numOctaves="2" seed="11" result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3 2.1" result="a" />
        <feComposite in="SourceGraphic" in2="a" operator="in" />
      </filter>
      <filter id={`b-${id}`}><feGaussianBlur stdDeviation="4" /></filter>
    </>
  )
}

const Paper = ({ id }) => (
  <>
    <rect x="14" y="20" width="292" height="184" rx="6" fill={PAPER} filter={`url(#p-${id})`} />
    <rect x="14" y="20" width="292" height="184" rx="6" fill="none" stroke="#e5dcf2" strokeWidth="1.5" />
  </>
)

const LightArrow = () => (
  <g stroke="#e0a83c" strokeWidth="2" fill="none" strokeLinecap="round">
    <circle cx="42" cy="42" r="7" fill="#f6d27a" stroke="none" />
    <path d="M56 54 L80 74 M80 74 l-9 -1 M80 74 l-1 -9" />
  </g>
)

/* ---------- Grafito: esfera ---------- */
function Sphere({ id, step, technique }) {
  const t = technique.palette
  const stops =
    step === 2
      ? [[0, '#fffdf9'], [0.2, t[0]], [1, t[1]]]
      : [[0, '#fffdf9'], [0.14, t[0]], [0.45, t[2]], [0.8, t[4]], [0.92, t[3]], [1, t[3]]]
  return (
    <>
      <defs>
        <radialGradient id={`sph-${id}`} cx="0.5" cy="0.5" r="0.55" fx="0.32" fy="0.3">
          {stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
        </radialGradient>
      </defs>
      {step <= 1 && <LightArrow />}
      {step >= 3 && <ellipse className={step === 3 ? 'ex2-new' : ''} cx="172" cy="170" rx="66" ry="11" fill={t[3]} opacity="0.55" filter={`url(#b-${id})`} />}
      {step >= 2 && <circle className={step === 2 || step === 3 ? 'ex2-new' : ''} cx="150" cy="106" r="58" fill={`url(#sph-${id})`} filter={`url(#g-${id})`} />}
      {step <= 3 && <circle cx="150" cy="106" r="58" fill="none" stroke={PENCIL} strokeWidth="1.1" strokeDasharray={step === 0 ? '0' : '0'} opacity={step >= 2 ? 0.5 : 1} />}
      {step >= 1 && step <= 3 && <ellipse className={step === 1 ? 'ex2-new' : ''} cx="128" cy="84" rx="13" ry="9" fill="none" stroke="#b59cf0" strokeWidth="1.4" strokeDasharray="3 3" />}
      {step === 4 && <ellipse className="ex2-new" cx="128" cy="84" rx="10" ry="7" fill="#fffdf9" opacity="0.7" filter={`url(#b-${id})`} />}
    </>
  )
}

/* ---------- Acuarela: degradado de dos colores ---------- */
function Gradient2({ id, step }) {
  const X = 40, Y = 72, W = 240, H = 74
  return (
    <>
      <defs>
        <linearGradient id={`blue-${id}`} x1="0" x2="1"><stop offset="0" stopColor="#3f6fd1" /><stop offset="1" stopColor="#3f6fd1" stopOpacity="0" /></linearGradient>
        <linearGradient id={`yel-${id}`} x1="0" x2="1"><stop offset="0" stopColor="#f2c230" stopOpacity="0" /><stop offset="1" stopColor="#f2c230" /></linearGradient>
        <linearGradient id={`mix-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#3f6fd1" /><stop offset="0.3" stopColor="#4f86d4" /><stop offset="0.5" stopColor="#5fa77a" />
          <stop offset="0.68" stopColor="#b9c94a" /><stop offset="1" stopColor="#f2c230" />
        </linearGradient>
      </defs>
      {step <= 3 && <rect x={X} y={Y} width={W} height={H} fill="#e7eefb" opacity="0.8" className={step === 0 ? 'ex2-new' : ''} />}
      {step <= 3 && <g stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8"><path d="M60 88 l40 0" /><path d="M170 128 l50 0" /><path d="M120 108 l24 0" /></g>}
      {(step === 1 || step === 2) && <rect className={step === 1 ? 'ex2-new' : ''} x={X} y={Y} width="120" height={H} fill={`url(#blue-${id})`} filter={`url(#w-${id})`} />}
      {step === 2 && <rect className="ex2-new" x={X + 140} y={Y} width="100" height={H} fill={`url(#yel-${id})`} filter={`url(#w-${id})`} />}
      {step >= 3 && <rect className={step === 3 ? 'ex2-new' : ''} x={X + 2} y={Y + 2} width={W - 4} height={H - 4} fill={`url(#mix-${id})`} opacity={step === 4 ? 0.85 : 0.95} filter={`url(#w-${id})`} />}
      <rect x={X} y={Y} width={W} height={H} fill="none" stroke={PENCIL} strokeWidth="1" opacity={step === 4 ? 0.25 : 0.7} />
      <g fontFamily="sans-serif" fontSize="9.5" fontWeight="600" fill="#8b8697" textAnchor="middle">
        <text x="60" y="168">azul</text><text x="160" y="168">verde</text><text x="262" y="168">amarillo</text>
      </g>
    </>
  )
}

/* ---------- Café: taza ---------- */
function Cup({ id, step, technique }) {
  const p = technique.palette
  const bodyStops =
    step === 1 ? [[0, p[0]], [0.24, p[0]], [0.28, PAPER], [0.36, PAPER], [0.4, p[0]], [1, p[0]]]
    : step === 2 ? [[0, p[1]], [0.24, p[0]], [0.28, PAPER], [0.36, PAPER], [0.42, p[0]], [0.66, p[2]], [1, p[2]]]
    : [[0, p[2]], [0.22, p[0]], [0.28, PAPER], [0.36, PAPER], [0.44, p[1]], [0.66, p[2]], [0.9, p[3]], [1, p[4]]]
  const handle = step === 1 ? p[0] : step === 2 ? p[2] : p[3]
  const body = 'M102 72 L111 148 Q150 166 189 148 L198 72 Z'
  return (
    <>
      <defs>
        <linearGradient id={`cup-${id}`} x1="0" x2="1">{bodyStops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient>
      </defs>
      {step === 0 ? (
        <g fill="none" stroke={PENCIL} strokeWidth="1.2" className="ex2-new">
          <ellipse cx="150" cy="160" rx="80" ry="14" />
          <path d={body} />
          <ellipse cx="150" cy="72" rx="48" ry="12" />
          <path d="M197 88 C234 86 234 134 191 132" />
        </g>
      ) : (
        <g filter={`url(#w-${id})`}>
          <ellipse cx="150" cy="160" rx="80" ry="14" fill={p[0]} opacity="0.8" />
          {step >= 3 && <ellipse className={step === 3 ? 'ex2-new' : ''} cx="172" cy="158" rx="54" ry="8" fill={p[3]} opacity="0.55" />}
          <path d="M197 88 C234 86 234 134 191 132" fill="none" stroke={handle} strokeWidth="9" strokeLinecap="round" />
          <path className={step <= 3 ? 'ex2-new' : ''} d={body} fill={`url(#cup-${id})`} />
          <ellipse cx="150" cy="72" rx="48" ry="12" fill={step >= 3 ? p[3] : p[0]} />
          {step >= 3 && <ellipse cx="150" cy="74" rx="42" ry="8.5" fill={p[4]} />}
        </g>
      )}
      {step >= 1 && step <= 3 && <ellipse cx="150" cy="72" rx="48" ry="12" fill="none" stroke={PENCIL} strokeWidth="0.8" opacity="0.4" />}
      {step === 4 && (
        <g className="ex2-new" fill="none" stroke={p[2]} strokeWidth="2.2" strokeLinecap="round" opacity="0.6">
          <path d="M132 56 q-8 -10 0 -18 q8 -8 0 -16" /><path d="M152 54 q-8 -10 0 -18 q8 -8 0 -18" /><path d="M172 56 q-8 -10 0 -18 q8 -8 0 -14" />
        </g>
      )}
    </>
  )
}

/* ---------- Puntillismo: esfera con puntos (puntos calculados una sola vez) ---------- */
function rand(seed) {
  let s = seed
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 }
}
const DOTS = (() => {
  const r = rand(42)
  const cx = 150, cy = 104, R = 58
  const L = [-0.5, -0.55, 0.67]
  const ln = Math.hypot(...L)
  const out = []
  for (let y = cy - R; y <= cy + R; y += 3.1) {
    for (let x = cx - R; x <= cx + R; x += 3.1) {
      const px = x + (r() - 0.5) * 3, py = y + (r() - 0.5) * 3
      const nx = (px - cx) / R, ny = (py - cy) / R
      const d2 = nx * nx + ny * ny
      if (d2 > 1) continue
      const nz = Math.sqrt(1 - d2)
      let lam = Math.max(0, (nx * L[0] + ny * L[1] + nz * L[2]) / ln)
      if (d2 > 0.86 && nx + ny > 0.4) lam += 0.12 // reflejo en el borde
      const p = lam > 0.93 ? 0 : Math.max(0.07, Math.pow(1 - Math.min(1, lam), 1.4) * 0.98)
      out.push({ x: px, y: py, v: r(), p, lam })
    }
  }
  for (let i = 0; i < 520; i++) { // sombra en la mesa
    const a = r() * Math.PI * 2, k = Math.sqrt(r())
    const px = 170 + Math.cos(a) * 66 * k, py = 170 + Math.sin(a) * 10 * k
    if (Math.hypot((px - 150) / 58, (py - 104) / 58) < 1) continue
    out.push({ x: px, y: py, v: r(), p: (1 - k) * 0.75, shadow: true })
  }
  return out
})()

function DotSphere({ step }) {
  const shown = DOTS.filter((d) => {
    if (d.shadow) return step >= 3 && d.v < d.p
    const sparse = d.p > 0 && d.v < 0.09
    if (step === 1) return sparse
    if (step === 2) return sparse || d.v < d.p * 0.5
    if (step >= 3) return d.v < d.p
    return false
  })
  return (
    <>
      {step <= 1 && <LightArrow />}
      {step <= 3 && <circle cx="150" cy="104" r="58" fill="none" stroke={PENCIL} strokeWidth="0.9" opacity={step === 0 ? 1 : 0.45} />}
      <g fill="#2c2a30">
        {shown.map((d, i) => <circle key={i} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r="1.05" />)}
      </g>
    </>
  )
}

/* ---------- Esténcil: hoja ---------- */
const LEAF = 'M0 -40 C 23 -29 27 11 0 40 C -27 11 -23 -29 0 -40 Z'
function Leaf({ id, x, y, rot = 0, color, scale = 1, className = '' }) {
  return (
    <g className={className} transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
      <path d={LEAF} fill={color} opacity="0.5" />
      <path d={LEAF} fill={color} filter={`url(#s-${id})`} />
      <path d="M0 40 L0 52" stroke={color} strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}
function StencilLeaf({ id, step, technique }) {
  const p = technique.palette
  return (
    <>
      <defs>
        <mask id={`m-${id}`}>
          <rect x="0" y="0" width="320" height="220" fill="#fff" />
          <path d={LEAF} transform="translate(160 106)" fill="#000" />
        </mask>
      </defs>
      {step === 0 && (
        <g className="ex2-new">
          <rect x="70" y="40" width="180" height="136" rx="4" fill="#efe8da" stroke="#d6cbb4" />
          <path d={LEAF} transform="translate(160 106)" fill="none" stroke={PENCIL} strokeWidth="1.2" />
        </g>
      )}
      {(step === 1 || step === 2) && (
        <>
          {step === 2 && <Leaf id={id} x={160} y={106} color={p[1]} className="ex2-new" />}
          <rect className={step === 1 ? 'ex2-new' : ''} x="70" y="40" width="180" height="136" rx="4" fill="#efe8da" stroke="#d6cbb4" mask={`url(#m-${id})`} opacity={step === 2 ? 0.92 : 1} />
          {step === 1 && <path d={LEAF} transform="translate(160 106)" fill="none" stroke={PENCIL} strokeWidth="1" strokeDasharray="3 3" />}
          {step === 2 && (
            <g transform="translate(232 96)">
              <rect x="-16" y="-26" width="32" height="26" rx="7" fill="#F3D36B" stroke="#c9a33d" strokeWidth="1.2" />
              <rect x="-16" y="-5" width="32" height="5" rx="2" fill={p[2]} opacity="0.8" />
            </g>
          )}
        </>
      )}
      {step === 3 && (
        <g>
          <Leaf id={id} x={90} y={96} rot={-30} color={p[1]} scale={0.9} />
          <Leaf id={id} x={162} y={118} rot={10} color={p[2]} className="ex2-new" />
          <Leaf id={id} x={236} y={88} rot={35} color={p[3]} scale={0.9} className="ex2-new" />
        </g>
      )}
      {step === 4 && (
        <g className="ex2-new">
          <Leaf id={id} x={70} y={130} rot={-50} color={p[0]} scale={0.75} />
          <Leaf id={id} x={110} y={84} rot={-20} color={p[1]} scale={0.9} />
          <Leaf id={id} x={170} y={128} rot={15} color={p[2]} />
          <Leaf id={id} x={196} y={76} rot={50} color={p[3]} scale={0.8} />
          <Leaf id={id} x={252} y={120} rot={80} color={p[4]} scale={0.85} />
        </g>
      )}
    </>
  )
}

/* ---------- Serigrafía: estrella ---------- */
const STAR = (() => {
  const pts = []
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const r = i % 2 === 0 ? 40 : 17
    pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`)
  }
  return pts.join(' ')
})()
function ScreenStar({ id, step, technique }) {
  const p = technique.palette
  return (
    <>
      <defs>
        <mask id={`ms-${id}`}>
          <rect x="0" y="0" width="320" height="220" fill="#fff" />
          <polygon points={STAR} transform="translate(160 110)" fill="#000" />
        </mask>
        <pattern id={`mesh-${id}`} width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 0 L5 0 M0 0 L0 5" stroke="#b9b3c4" strokeWidth="0.5" />
        </pattern>
      </defs>
      {step === 0 && <polygon className="ex2-new" points={STAR} transform="translate(160 110)" fill="none" stroke={PENCIL} strokeWidth="1.2" />}
      {step === 1 && (
        <g className="ex2-new">
          <rect x="80" y="44" width="160" height="132" rx="3" fill="#f5efe4" stroke="#ddd2bf" mask={`url(#ms-${id})`} />
          <polygon points={STAR} transform="translate(160 110)" fill="none" stroke={PENCIL} strokeDasharray="3 3" />
        </g>
      )}
      {(step === 2 || step === 3) && (
        <g>
          <rect x="80" y="44" width="160" height="132" rx="3" fill="#f5efe4" mask={`url(#ms-${id})`} />
          {step === 3 && <polygon className="ex2-new" points={STAR} transform="translate(160 110)" fill={p[3]} />}
          <rect x="56" y="34" width="208" height="152" fill={`url(#mesh-${id})`} opacity="0.9" />
          <rect x="56" y="34" width="208" height="152" rx="4" fill="none" stroke="#a79fb3" strokeWidth="10" className={step === 2 ? 'ex2-new' : ''} />
          {step === 3 && (
            <g className="ex2-new">
              <rect x="66" y="166" width="188" height="7" rx="3" fill={p[3]} opacity="0.85" />
              <g transform="translate(232 170)">
                <rect x="-4" y="-48" width="8" height="34" rx="3" fill="#3a3346" />
                <rect x="-24" y="-16" width="48" height="10" rx="3" fill="#c9c2d4" />
                <rect x="-24" y="-7" width="48" height="7" rx="2" fill={p[4]} />
              </g>
            </g>
          )}
        </g>
      )}
      {step === 4 && (
        <g className="ex2-new">
          <polygon points={STAR} transform="translate(80 104) rotate(-8) scale(0.8)" fill={p[2]} filter={`url(#s-${id})`} />
          <polygon points={STAR} transform="translate(160 112)" fill={p[3]} />
          <polygon points={STAR} transform="translate(242 100) rotate(10) scale(0.85)" fill={p[4]} />
          <text x="160" y="186" fontFamily="sans-serif" fontSize="9.5" fontWeight="600" fill="#8b8697" textAnchor="middle">¡tu favorita!</text>
        </g>
      )}
    </>
  )
}

export function Exercise2Art({ technique, step = 4, className = '' }) {
  const id = useId().replace(/:/g, '')
  const props = { id, step, technique }
  let body
  switch (technique.id) {
    case 'grafito': body = <Sphere {...props} />; break
    case 'acuarela': body = <Gradient2 {...props} />; break
    case 'cafe': body = <Cup {...props} />; break
    case 'puntillismo': body = <DotSphere {...props} />; break
    case 'estencil': body = <StencilLeaf {...props} />; break
    default: body = <ScreenStar {...props} />
  }
  return (
    <svg viewBox="0 0 320 220" className={className} aria-hidden="true">
      <defs><Defs id={id} /></defs>
      <Paper id={id} />
      {body}
    </svg>
  )
}
