import { Link } from 'react-router'
import { cn } from '@/lib/cn'

/** Stylised molecular-flower mark. TODO: replace with the final logo SVG. */
export function LogoMark({ className }: { className?: string }) {
  const petals = Array.from({ length: 6 }, (_, i) => {
    const angle = (i * Math.PI) / 3 - Math.PI / 2
    return { x: 16 + Math.cos(angle) * 9.5, y: 16 + Math.sin(angle) * 9.5, i }
  })
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn('size-8', className)}
      aria-hidden="true"
      focusable="false"
    >
      {petals.map((p) => (
        <line
          key={`l${p.i}`}
          x1="16"
          y1="16"
          x2={p.x}
          y2={p.y}
          stroke="var(--color-brand-300)"
          strokeWidth="1.4"
        />
      ))}
      {petals.map((p) => (
        <circle
          key={p.i}
          cx={p.x}
          cy={p.y}
          r="4.6"
          fill={p.i % 2 === 0 ? 'var(--color-brand-500)' : 'var(--color-brand-300)'}
          fillOpacity={p.i % 2 === 0 ? 0.95 : 0.85}
        />
      ))}
      <circle cx="16" cy="16" r="4.2" fill="var(--color-ink)" />
      <circle cx="14.8" cy="14.8" r="1.2" fill="var(--color-aqua-300)" />
    </svg>
  )
}

interface LogoProps {
  className?: string
  tone?: 'light' | 'dark'
  onClick?: () => void
}

export function Logo({ className, tone = 'light', onClick }: LogoProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={cn('inline-flex min-h-11 items-center gap-2.5', className)}
      aria-label="Diplopharma — home"
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          translate="no"
          className={cn(
            'notranslate font-display text-[1.0625rem] font-semibold tracking-[-0.02em]',
            tone === 'dark' ? 'text-white' : 'text-ink',
          )}
        >
          Diplopharma
        </span>
        <span
          className={cn(
            'mt-1 text-[0.625rem] font-medium tracking-[0.22em] uppercase',
            tone === 'dark' ? 'text-brand-200' : 'text-muted',
          )}
        >
          Pharmaceutical
        </span>
      </span>
    </Link>
  )
}
