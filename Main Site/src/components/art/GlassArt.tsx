import { useId, type JSX } from 'react'
import { cn } from '@/lib/cn'
import type { ArtName } from '@/types/content'

/*
 * Frosted-glass art. `GlassArt` shows the 3D renders in /public/images/art by
 * default; the SVG drawings below are the lightweight `variant="vector"` and
 * the placeholder inside <Media> while a photo is missing.
 * All of them are decorative: aria-hidden, no alt text needed.
 */

type Ids = ReturnType<typeof useArtIds>

function useArtIds() {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, '')
  return {
    orb: `${raw}orb`,
    deep: `${raw}deep`,
    glass: `${raw}glass`,
    rod: `${raw}rod`,
    blur: `${raw}blur`,
    shadow: `${raw}shadow`,
    clip: `${raw}clip`,
    tint: `${raw}tint`,
  }
}

const brand = (step: number) => ({ stopColor: `var(--color-brand-${step})` })

function Defs({ ids }: { ids: Ids }) {
  return (
    <defs>
      <radialGradient id={ids.orb} cx="34%" cy="28%" r="78%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
        <stop offset="38%" style={brand(100)} stopOpacity="0.8" />
        <stop offset="80%" style={brand(300)} stopOpacity="0.75" />
        <stop offset="100%" style={brand(500)} stopOpacity="0.9" />
      </radialGradient>
      <radialGradient id={ids.deep} cx="34%" cy="28%" r="80%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
        <stop offset="30%" style={brand(300)} stopOpacity="0.9" />
        <stop offset="75%" style={brand(500)} stopOpacity="0.95" />
        <stop offset="100%" style={brand(700)} stopOpacity="1" />
      </radialGradient>
      <linearGradient id={ids.glass} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
        <stop offset="55%" style={brand(100)} stopOpacity="0.55" />
        <stop offset="100%" style={brand(300)} stopOpacity="0.7" />
      </linearGradient>
      <linearGradient id={ids.tint} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" style={brand(300)} stopOpacity="0.85" />
        <stop offset="100%" style={brand(500)} stopOpacity="0.9" />
      </linearGradient>
      <linearGradient id={ids.rod} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" style={brand(200)} stopOpacity="0.8" />
        <stop offset="50%" stopColor="#fff" stopOpacity="0.9" />
        <stop offset="100%" style={brand(300)} stopOpacity="0.8" />
      </linearGradient>
      <radialGradient id={ids.shadow}>
        <stop offset="0%" style={brand(400)} stopOpacity="0.35" />
        <stop offset="100%" style={brand(400)} stopOpacity="0" />
      </radialGradient>
      <filter id={ids.blur} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>
  )
}

interface OrbProps {
  ids: Ids
  cx: number
  cy: number
  r: number
  deep?: boolean
}

function Orb({ ids, cx, cy, r, deep }: OrbProps) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${deep ? ids.deep : ids.orb})`} />
      <circle
        cx={cx}
        cy={cy}
        r={r - Math.max(0.75, r * 0.02)}
        fill="none"
        stroke="#fff"
        strokeOpacity="0.75"
        strokeWidth={Math.max(1, r * 0.035)}
      />
      <ellipse
        cx={cx - r * 0.3}
        cy={cy - r * 0.42}
        rx={r * 0.36}
        ry={r * 0.17}
        transform={`rotate(-28 ${cx - r * 0.3} ${cy - r * 0.42})`}
        fill="#fff"
        opacity="0.85"
        filter={r > 20 ? `url(#${ids.blur})` : undefined}
      />
      <path
        d={`M ${cx + r * 0.55} ${cy + r * 0.25} A ${r * 0.7} ${r * 0.7} 0 0 1 ${cx + r * 0.1} ${cy + r * 0.72}`}
        fill="none"
        stroke="#fff"
        strokeOpacity="0.55"
        strokeWidth={Math.max(1, r * 0.05)}
        strokeLinecap="round"
      />
      {r > 30 && (
        <>
          <circle cx={cx + r * 0.2} cy={cy + r * 0.05} r={r * 0.05} fill="#fff" opacity="0.6" />
          <circle cx={cx - r * 0.15} cy={cy + r * 0.35} r={r * 0.035} fill="#fff" opacity="0.5" />
          <circle cx={cx + r * 0.38} cy={cy - r * 0.2} r={r * 0.03} fill="#fff" opacity="0.55" />
        </>
      )}
    </g>
  )
}

function Shadow({
  ids,
  cx,
  cy,
  rx,
  ry,
}: {
  ids: Ids
  cx: number
  cy: number
  rx: number
  ry: number
}) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${ids.shadow})`} />
}

interface ArtProps {
  className?: string
}

const svgProps = {
  'aria-hidden': true,
  focusable: false,
  xmlns: 'http://www.w3.org/2000/svg',
} as const

export function GlassMolecule({ className }: ArtProps) {
  const ids = useArtIds()
  const nodes = [
    { cx: 200, cy: 190, r: 64, deep: true },
    { cx: 92, cy: 108, r: 38 },
    { cx: 316, cy: 100, r: 32 },
    { cx: 104, cy: 300, r: 30 },
    { cx: 302, cy: 292, r: 46 },
    { cx: 212, cy: 360, r: 20 },
  ]
  const [center, ...rest] = nodes
  return (
    <svg viewBox="0 0 400 400" className={className} {...svgProps}>
      <Defs ids={ids} />
      <Shadow ids={ids} cx={210} cy={388} rx={150} ry={10} />
      {rest.map((n, i) => (
        <g key={i}>
          <line
            x1={center.cx}
            y1={center.cy}
            x2={n.cx}
            y2={n.cy}
            stroke={`url(#${ids.rod})`}
            strokeWidth="14"
            strokeLinecap="round"
            opacity="0.55"
          />
          <line
            x1={center.cx}
            y1={center.cy}
            x2={n.cx}
            y2={n.cy}
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>
      ))}
      <line
        x1={302}
        y1={292}
        x2={212}
        y2={360}
        stroke={`url(#${ids.rod})`}
        strokeWidth="10"
        opacity="0.5"
        strokeLinecap="round"
      />
      {nodes.map((n, i) => (
        <Orb key={i} ids={ids} {...n} />
      ))}
    </svg>
  )
}

export function GlassCapsule({ className }: ArtProps) {
  const ids = useArtIds()
  const pellets = Array.from({ length: 46 }, (_, i) => {
    const col = i % 12
    const row = Math.floor(i / 12)
    return {
      cx: 78 + col * 22 + (row % 2) * 11 + ((i * 37) % 7),
      cy: 128 + row * 18 + ((i * 13) % 6),
      r: 6 + ((i * 7) % 4),
    }
  })
  return (
    <svg viewBox="0 0 400 300" className={className} {...svgProps}>
      <Defs ids={ids} />
      <Shadow ids={ids} cx={200} cy={250} rx={170} ry={16} />
      <g transform="rotate(-22 200 155)">
        <clipPath id={ids.clip}>
          <rect x="60" y="110" width="280" height="90" rx="45" />
        </clipPath>
        <g clipPath={`url(#${ids.clip})`}>
          <rect x="60" y="110" width="280" height="90" fill={`url(#${ids.glass})`} />
          {pellets.map((p, i) => (
            <circle
              key={i}
              cx={p.cx}
              cy={p.cy}
              r={p.r}
              fill="#fff"
              opacity="0.92"
              stroke="var(--color-brand-200)"
              strokeWidth="1"
            />
          ))}
          <rect x="60" y="110" width="140" height="90" fill={`url(#${ids.tint})`} opacity="0.72" />
          <rect x="198" y="110" width="4" height="90" fill="#fff" opacity="0.6" />
        </g>
        <rect
          x="60"
          y="110"
          width="280"
          height="90"
          rx="45"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.85"
          strokeWidth="2.5"
        />
        <rect
          x="90"
          y="120"
          width="220"
          height="12"
          rx="6"
          fill="#fff"
          opacity="0.7"
          filter={`url(#${ids.blur})`}
        />
      </g>
    </svg>
  )
}

export function GlassPetri({ className }: ArtProps) {
  const ids = useArtIds()
  const lines = Array.from({ length: 11 }, (_, i) => ({
    x: 128 + i * 15,
    top: 70 + ((i * 41) % 70),
  }))
  return (
    <svg viewBox="0 0 400 320" className={className} {...svgProps}>
      <Defs ids={ids} />
      <Shadow ids={ids} cx={200} cy={286} rx={180} ry={18} />
      {/* Petri dish */}
      <ellipse cx="200" cy="252" rx="164" ry="40" fill={`url(#${ids.glass})`} />
      <path d="M36 240 v12 a164 40 0 0 0 328 0 v-12" fill={`url(#${ids.orb})`} opacity="0.55" />
      <ellipse
        cx="200"
        cy="240"
        rx="164"
        ry="40"
        fill="none"
        stroke="#fff"
        strokeWidth="2.5"
        strokeOpacity="0.9"
      />
      <ellipse
        cx="200"
        cy="242"
        rx="140"
        ry="30"
        fill="none"
        stroke="var(--color-brand-300)"
        strokeOpacity="0.5"
      />
      {/* Tilted lens disc */}
      <g transform="rotate(-14 205 150)">
        <clipPath id={ids.clip}>
          <ellipse cx="205" cy="150" rx="96" ry="118" />
        </clipPath>
        <ellipse cx="205" cy="150" rx="96" ry="118" fill={`url(#${ids.orb})`} />
        <g clipPath={`url(#${ids.clip})`}>
          {lines.map((l, i) => (
            <g key={i}>
              <line
                x1={l.x}
                y1={l.top}
                x2={l.x}
                y2="268"
                stroke="#fff"
                strokeOpacity="0.75"
                strokeWidth="1.5"
              />
              <circle cx={l.x} cy={l.top} r="3.5" fill="var(--color-brand-600)" opacity="0.8" />
            </g>
          ))}
        </g>
        <ellipse
          cx="205"
          cy="150"
          rx="96"
          ry="118"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
          strokeOpacity="0.85"
        />
        <ellipse
          cx="170"
          cy="78"
          rx="40"
          ry="14"
          transform="rotate(-30 170 78)"
          fill="#fff"
          opacity="0.8"
          filter={`url(#${ids.blur})`}
        />
      </g>
    </svg>
  )
}

export function GlassDna({ className }: ArtProps) {
  const ids = useArtIds()
  const steps = 13
  const beads = Array.from({ length: steps }, (_, i) => {
    const t = (i / (steps - 1)) * Math.PI * 2.4
    const y = 50 + i * 22
    return { y, a: 130 + Math.sin(t) * 46, b: 130 - Math.sin(t) * 46, depth: Math.cos(t) }
  })
  const bars = [
    { x: 250, h: 90 },
    { x: 296, h: 150 },
    { x: 342, h: 210 },
  ]
  return (
    <svg viewBox="0 0 400 400" className={className} {...svgProps}>
      <Defs ids={ids} />
      <Shadow ids={ids} cx={200} cy={372} rx={180} ry={14} />
      <ellipse
        cx="130"
        cy="350"
        rx="80"
        ry="18"
        fill={`url(#${ids.glass})`}
        stroke="#fff"
        strokeOpacity="0.8"
        strokeWidth="2"
      />
      {beads.map((s, i) => (
        <line
          key={`r${i}`}
          x1={s.a}
          y1={s.y}
          x2={s.b}
          y2={s.y}
          stroke="#fff"
          strokeOpacity="0.6"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
      {beads.map((s, i) => (
        <g key={`b${i}`}>
          <Orb ids={ids} cx={s.a} cy={s.y} r={s.depth > 0 ? 13 : 10} deep={i % 4 === 0} />
          <Orb ids={ids} cx={s.b} cy={s.y} r={s.depth > 0 ? 10 : 13} />
        </g>
      ))}
      {bars.map((bar, i) => {
        const top = 350 - bar.h
        return (
          <g key={i}>
            <rect x={bar.x - 18} y={top} width="36" height={bar.h} fill={`url(#${ids.glass})`} />
            <rect
              x={bar.x - 18}
              y={top + bar.h * 0.35}
              width="36"
              height={bar.h * 0.65}
              fill={`url(#${ids.tint})`}
              opacity="0.55"
            />
            <ellipse cx={bar.x} cy={350} rx="18" ry="6" fill={`url(#${ids.orb})`} />
            <ellipse
              cx={bar.x}
              cy={top}
              rx="18"
              ry="6"
              fill="#fff"
              fillOpacity="0.8"
              stroke="var(--color-brand-300)"
              strokeOpacity="0.6"
            />
            <line
              x1={bar.x - 10}
              y1={top + 10}
              x2={bar.x - 10}
              y2={350 - 8}
              stroke="#fff"
              strokeOpacity="0.8"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        )
      })}
    </svg>
  )
}

export function GlassBubbles({ className }: ArtProps) {
  const ids = useArtIds()
  const bubbles = [
    { cx: 200, cy: 190, r: 92, deep: true },
    { cx: 92, cy: 120, r: 46 },
    { cx: 320, cy: 96, r: 36 },
    { cx: 316, cy: 286, r: 58 },
    { cx: 98, cy: 290, r: 34 },
    { cx: 170, cy: 340, r: 22 },
    { cx: 250, cy: 62, r: 18 },
    { cx: 48, cy: 208, r: 14 },
  ]
  return (
    <svg viewBox="0 0 400 400" className={className} {...svgProps}>
      <Defs ids={ids} />
      <Shadow ids={ids} cx={200} cy={384} rx={160} ry={10} />
      {bubbles.map((b, i) => (
        <Orb key={i} ids={ids} {...b} />
      ))}
    </svg>
  )
}

export function GlassSphere({ className }: ArtProps) {
  const ids = useArtIds()
  return (
    <svg viewBox="0 0 400 400" className={className} {...svgProps}>
      <Defs ids={ids} />
      <Shadow ids={ids} cx={200} cy={384} rx={150} ry={12} />
      <Orb ids={ids} cx={200} cy={196} r={168} />
      <g opacity="0.9">
        <line
          x1="200"
          y1="196"
          x2="140"
          y2="140"
          stroke="#fff"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.7"
        />
        <line
          x1="200"
          y1="196"
          x2="268"
          y2="160"
          stroke="#fff"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.7"
        />
        <line
          x1="200"
          y1="196"
          x2="214"
          y2="272"
          stroke="#fff"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.7"
        />
        <Orb ids={ids} cx={200} cy={196} r={40} deep />
        <Orb ids={ids} cx={140} cy={140} r={24} />
        <Orb ids={ids} cx={268} cy={160} r={20} />
        <Orb ids={ids} cx={214} cy={272} r={26} deep />
      </g>
    </svg>
  )
}

export function GlassCells({ className }: ArtProps) {
  const ids = useArtIds()
  const cells = [
    { cx: 120, cy: 120, r: 90 },
    { cx: 300, cy: 300, r: 120, deep: true },
    { cx: 520, cy: 110, r: 70 },
    { cx: 690, cy: 260, r: 110 },
    { cx: 430, cy: 230, r: 40 },
    { cx: 40, cy: 330, r: 50 },
    { cx: 780, cy: 70, r: 36 },
    { cx: 600, cy: 380, r: 30 },
    { cx: 230, cy: 40, r: 20 },
  ]
  return (
    <svg
      viewBox="0 0 800 400"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      {...svgProps}
    >
      <Defs ids={ids} />
      {cells.map((c, i) => (
        <g key={i}>
          <Orb ids={ids} {...c} />
          <circle
            cx={c.cx + c.r * 0.1}
            cy={c.cy + c.r * 0.08}
            r={c.r * 0.3}
            fill="var(--color-brand-400)"
            opacity="0.18"
          />
        </g>
      ))}
    </svg>
  )
}

const registry: Record<ArtName, (props: ArtProps) => JSX.Element> = {
  molecule: GlassMolecule,
  capsule: GlassCapsule,
  petri: GlassPetri,
  dna: GlassDna,
  bubbles: GlassBubbles,
  sphere: GlassSphere,
  cells: GlassCells,
}

/** Pre-rendered 3D glass objects with real transparency, in /public/images/art. */
const renders: Record<ArtName, { w: number; h: number }> = {
  molecule: { w: 1000, h: 809 },
  dna: { w: 1000, h: 825 },
  capsule: { w: 1000, h: 756 },
  petri: { w: 1000, h: 726 },
  sphere: { w: 1000, h: 857 },
  bubbles: { w: 1000, h: 656 },
  cells: { w: 1000, h: 748 },
}

interface GlassArtProps {
  name: ArtName
  className?: string
  /** `render` (default) shows the 3D glass image; `vector` the lightweight SVG drawing. */
  variant?: 'render' | 'vector'
  /** Load straight away (above-the-fold art) instead of lazily. */
  priority?: boolean
}

export function GlassArt({ name, className, variant = 'render', priority }: GlassArtProps) {
  if (variant === 'render') {
    const { w, h } = renders[name]
    return (
      <picture aria-hidden="true" className={cn('block h-auto w-full', className)}>
        <source type="image/avif" srcSet={`/images/art/${name}.avif`} />
        <img
          src={`/images/art/${name}.webp`}
          alt=""
          width={w}
          height={h}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          className="h-auto w-full select-none"
        />
      </picture>
    )
  }
  const Component = registry[name]
  return <Component className={cn('h-auto w-full', className)} />
}
