import { useId } from 'react'
import { cn } from '@/lib/cn'

/**
 * Translucent glass anatomy figure (head to abdomen) used by the Science body map.
 * viewBox is 400×600; hotspot positions in therapeuticAreas.ts are % of this box.
 * TODO: swap for the final 3D render (public/images/body-map.webp) when available.
 */
export function BodyFigure({ className }: { className?: string }) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = (name: string) => `${raw}${name}`

  return (
    <svg
      viewBox="0 0 400 600"
      className={cn('h-auto w-full', className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={id('skin')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="45%" style={{ stopColor: 'var(--color-brand-100)' }} stopOpacity="0.75" />
          <stop offset="100%" style={{ stopColor: 'var(--color-brand-300)' }} stopOpacity="0.7" />
        </linearGradient>
        <radialGradient id={id('organ')} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="60%" style={{ stopColor: 'var(--color-brand-300)' }} stopOpacity="0.75" />
          <stop offset="100%" style={{ stopColor: 'var(--color-brand-500)' }} stopOpacity="0.85" />
        </radialGradient>
        <linearGradient id={id('fade')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="70%" stopColor="#fff" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={id('mask')}>
          <rect width="400" height="600" fill={`url(#${id('fade')})`} />
        </mask>
        <filter id={id('soft')} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <g mask={`url(#${id('mask')})`}>
        {/* glow */}
        <ellipse
          cx="200"
          cy="300"
          rx="170"
          ry="260"
          style={{ fill: 'var(--color-brand-200)' }}
          opacity="0.35"
          filter={`url(#${id('soft')})`}
        />

        {/* silhouette */}
        <path
          d="M172 148 C172 172 168 188 150 197 C114 210 86 214 73 240 C60 266 58 322 60 382 C62 432 66 472 70 540 L100 540 C98 478 100 424 108 372 C112 430 118 480 120 600 L280 600 C282 480 288 430 292 372 C300 424 302 478 300 540 L330 540 C334 472 338 432 340 382 C342 322 340 266 327 240 C314 214 286 210 250 197 C232 188 228 172 228 148 Z"
          fill={`url(#${id('skin')})`}
          stroke="#fff"
          strokeWidth="2"
          strokeOpacity="0.9"
        />
        <ellipse
          cx="200"
          cy="90"
          rx="54"
          ry="64"
          fill={`url(#${id('skin')})`}
          stroke="#fff"
          strokeWidth="2"
          strokeOpacity="0.9"
        />

        {/* brain */}
        <ellipse cx="200" cy="76" rx="40" ry="32" fill={`url(#${id('organ')})`} opacity="0.85" />
        <path
          d="M172 70 q10 -14 22 -4 q8 -12 20 -2 q12 -6 16 8 M170 86 q14 6 26 -2 q10 8 24 0 q10 4 14 -4 M200 46 v58"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.7"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* spine / nerve network */}
        <path
          d="M200 150 V520 M200 220 q-40 10 -70 40 M200 220 q40 10 70 40 M200 330 q-50 20 -84 60 M200 330 q50 20 84 60 M200 430 q-34 30 -60 70 M200 430 q34 30 60 70"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.55"
          strokeWidth="1.25"
          strokeDasharray="2 5"
          strokeLinecap="round"
        />

        {/* thyroid / lymph */}
        <circle cx="232" cy="172" r="7" fill={`url(#${id('organ')})`} />
        <circle cx="168" cy="172" r="6" fill={`url(#${id('organ')})`} opacity="0.8" />

        {/* lungs */}
        <path
          d="M188 236 C160 232 132 262 128 312 C125 352 138 372 160 368 C180 364 190 340 190 300 Z"
          fill={`url(#${id('organ')})`}
          opacity="0.75"
        />
        <path
          d="M212 236 C240 232 268 262 272 312 C275 352 262 372 240 368 C220 364 210 340 210 300 Z"
          fill={`url(#${id('organ')})`}
          opacity="0.75"
        />

        {/* heart */}
        <path
          d="M216 296 c-10 -16 -36 -10 -32 12 c3 16 22 26 32 36 c10 -10 30 -22 32 -38 c2 -20 -22 -26 -32 -10 Z"
          style={{ fill: 'var(--color-brand-500)' }}
          opacity="0.75"
        />

        {/* liver + stomach */}
        <path
          d="M128 392 C150 378 196 380 208 392 C214 412 196 426 168 428 C140 430 122 414 128 392 Z"
          fill={`url(#${id('organ')})`}
          opacity="0.8"
        />
        <path
          d="M222 392 C246 384 270 396 266 420 C262 440 238 446 226 432 C216 420 214 402 222 392 Z"
          fill={`url(#${id('organ')})`}
          opacity="0.7"
        />

        {/* intestines */}
        <path
          d="M160 452 q20 -14 40 0 q20 14 40 0 M156 474 q22 -14 44 0 q22 14 44 0 M162 496 q20 -12 38 0 q18 12 38 0"
          fill="none"
          style={{ stroke: 'var(--color-brand-400)' }}
          strokeOpacity="0.7"
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* highlights */}
        <path
          d="M86 260 C80 300 80 340 84 380"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.8"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <ellipse
          cx="180"
          cy="50"
          rx="18"
          ry="8"
          transform="rotate(-25 180 50)"
          fill="#fff"
          opacity="0.8"
        />
      </g>
    </svg>
  )
}
