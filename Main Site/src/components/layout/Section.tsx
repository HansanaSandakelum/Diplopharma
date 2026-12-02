import type { ReactNode } from 'react'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { Reveal } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { cn } from '@/lib/cn'
import { Container } from './Container'

export type SectionVariant = 'canvas' | 'surface' | 'tint' | 'night'

const backgrounds: Record<SectionVariant, string> = {
  canvas: 'bg-canvas',
  surface: 'bg-surface',
  tint: 'bg-tint',
  night: 'bg-night text-brand-100',
}

interface SectionProps {
  children: ReactNode
  variant?: SectionVariant
  id?: string
  className?: string
  containerClassName?: string
  /** Skip the inner <Container> (for full-bleed layouts) */
  bleed?: boolean
  /** Remove the default vertical padding */
  flush?: boolean
  labelledBy?: string
}

export function Section({
  children,
  variant = 'canvas',
  id,
  className,
  containerClassName,
  bleed,
  flush,
  labelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        'relative scroll-mt-24',
        backgrounds[variant],
        !flush && 'py-24 md:py-32',
        className,
      )}
    >
      {bleed ? children : <Container className={containerClassName}>{children}</Container>}
    </section>
  )
}

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  body?: ReactNode
  /** Rendered to the right of the heading on large screens */
  aside?: ReactNode
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
  id?: string
  className?: string
}

/** Eyebrow + split heading + optional intro, used at the top of most sections. */
export function SectionHeader({
  eyebrow,
  title,
  body,
  aside,
  tone = 'light',
  align = 'left',
  as = 'h2',
  id,
  className,
}: SectionHeaderProps) {
  const dark = tone === 'dark'
  return (
    <div
      className={cn(
        'grid gap-8',
        aside && 'lg:grid-cols-12 lg:items-end',
        align === 'center' && 'mx-auto max-w-3xl text-center',
        className,
      )}
    >
      <div className={cn(aside && 'lg:col-span-7')}>
        {eyebrow && (
          <Reveal y={12}>
            <Eyebrow tone={tone} className={cn('mb-5', align === 'center' && 'justify-center')}>
              {eyebrow}
            </Eyebrow>
          </Reveal>
        )}
        <div id={id}>
          <SplitHeading as={as} text={title} className={cn(dark && 'text-white')} />
        </div>
        {body && !aside && (
          <Reveal delay={0.15}>
            <div
              className={cn(
                'mt-6 max-w-2xl text-lg',
                dark ? 'text-brand-100/80' : 'text-ink-soft',
                align === 'center' && 'mx-auto',
              )}
            >
              {body}
            </div>
          </Reveal>
        )}
      </div>
      {aside && (
        <Reveal delay={0.15} className="lg:col-span-5 lg:pb-2">
          {body && (
            <div className={cn('mb-6 text-lg', dark ? 'text-brand-100/80' : 'text-ink-soft')}>
              {body}
            </div>
          )}
          {aside}
        </Reveal>
      )}
    </div>
  )
}
