import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { GlassArt } from '@/components/art/GlassArt'
import { Float } from '@/components/motion/Float'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'
import type { ArtName } from '@/types/content'
import { Container } from './Container'

interface PageHeroProps {
  eyebrow: string
  title: string
  body?: ReactNode
  actions?: ReactNode
  art?: ArtName
  /** Replaces the floating art on the right (e.g. a photo) */
  aside?: ReactNode
  className?: string
  /** Extra classes for the H1 (e.g. a smaller size) */
  titleClassName?: string
  /** Extra classes for the intro text (e.g. a smaller size) */
  bodyClassName?: string
  children?: ReactNode
}

/** Shared hero for inner pages: eyebrow, H1, intro and a floating glass render. */
export function PageHero({
  eyebrow,
  title,
  body,
  actions,
  art,
  aside,
  className,
  titleClassName,
  bodyClassName,
  children,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden bg-canvas pt-36 pb-20 md:pt-44 md:pb-28',
        'bg-[radial-gradient(circle_at_78%_18%,var(--color-brand-100),transparent_55%)]',
        className,
      )}
    >
      <Container className="relative grid items-center gap-12 lg:grid-cols-12">
        <div className={cn(art || aside ? 'lg:col-span-7' : 'lg:col-span-10')}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
          </motion.div>
          <SplitHeading as="h1" text={title} immediate delay={0.1} className={titleClassName} />
          {body && (
            <motion.div
              className={cn('mt-7 max-w-2xl text-lg text-ink-soft', bodyClassName)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.35 }}
            >
              {body}
            </motion.div>
          )}
          {actions && (
            <motion.div
              className="mt-9 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.45 }}
            >
              {actions}
            </motion.div>
          )}
        </div>
        {(art || aside) && (
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.1 }}
          >
            {aside ?? (
              <Float className="mx-auto max-w-sm lg:max-w-md">
                <GlassArt name={art!} priority />
              </Float>
            )}
          </motion.div>
        )}
      </Container>
      {children}
    </section>
  )
}
