import * as Tabs from '@radix-ui/react-tabs'
import { motion } from 'motion/react'
import { ArrowRight, Pause, Play } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { BodyFigure } from '@/components/art/BodyFigure'
import { Section, SectionHeader } from '@/components/layout/Section'
import { Reveal } from '@/components/motion/Reveal'
import { IconChip } from '@/components/ui/IconChip'
import { KeepEnglish } from '@/components/ui/KeepEnglish'
import { bodyMapHeading } from '@/data/science'
import { therapeuticAreas } from '@/data/therapeuticAreas'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'
import type { TherapeuticArea, TherapeuticAreaSlug } from '@/types/content'

const SUBTOPIC_MS = 4000

/** Right-hand panel: heading, copy and auto-advancing sub-topic list. */
function AreaPanel({ area }: { area: TherapeuticArea }) {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovering, setHovering] = useState(false)
  const running = !reduced && !paused && !hovering

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_OUT }}
    >
      <h3 className="text-[1.75rem] leading-tight">{area.heading}</h3>
      <p className="mt-4 text-ink-soft">
        <KeepEnglish text={area.body} />
      </p>

      <div className="mt-8 flex items-center justify-between">
        <p className="text-eyebrow font-medium text-muted">Research focus</p>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex size-11 items-center justify-center rounded-full text-muted hover:bg-brand-100 hover:text-ink"
            aria-label={paused ? 'Resume auto-advance' : 'Pause auto-advance'}
          >
            {paused ? (
              <Play strokeWidth={1.5} className="size-4" />
            ) : (
              <Pause strokeWidth={1.5} className="size-4" />
            )}
          </button>
        )}
      </div>
      <ul
        className="mt-2 border-t border-line"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={() => setHovering(false)}
      >
        {area.subTopics.map((topic, i) => {
          const active = i === index
          return (
            <li key={topic.title} className="relative border-b border-line">
              <button
                type="button"
                onClick={() => {
                  setIndex(i)
                  setPaused(true)
                }}
                aria-expanded={active}
                className={cn(
                  'flex min-h-12 w-full items-center justify-between py-3 text-left font-medium transition-colors',
                  active ? 'text-ink' : 'text-muted hover:text-ink',
                )}
              >
                <span>
                  <KeepEnglish text={topic.title} />
                </span>
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className={cn(
                    'size-4 transition-all duration-300',
                    active ? 'opacity-100' : '-translate-x-2 opacity-0',
                  )}
                />
              </button>
              {active && (
                <>
                  <motion.p
                    className="pb-4 text-sm text-ink-soft"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.4, ease: EASE_OUT }}
                  >
                    <KeepEnglish text={topic.body} />
                  </motion.p>
                  <span className="absolute inset-x-0 -bottom-px h-0.5 bg-line" aria-hidden="true">
                    <motion.span
                      key={`${area.slug}-${i}-${running}`}
                      className="block h-full origin-left bg-brand-500"
                      initial={{ scaleX: running ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: running ? SUBTOPIC_MS / 1000 : 0, ease: 'linear' }}
                      onAnimationComplete={() => {
                        if (running) setIndex((current) => (current + 1) % area.subTopics.length)
                      }}
                    />
                  </span>
                </>
              )}
            </li>
          )
        })}
      </ul>
      <Link
        to={`/therapeutic-areas/${area.slug}`}
        className="mt-8 inline-flex min-h-11 items-center gap-2 font-medium text-ink hover:text-brand-700"
      >
        Explore {area.title}
        <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
      </Link>
    </motion.div>
  )
}

/**
 * The signature interaction of the Science page. Pills (Radix Tabs) and body
 * hotspots both select a therapeutic area; the right panel crossfades.
 */
export function BodyMap() {
  const [active, setActive] = useState<TherapeuticAreaSlug>(therapeuticAreas[0].slug)
  const desktop = useMediaQuery('(min-width: 1024px)')

  return (
    <Section variant="surface" id="body-map">
      <SectionHeader eyebrow={bodyMapHeading.eyebrow} title={bodyMapHeading.title} align="center" />

      <Tabs.Root
        value={active}
        onValueChange={(value) => setActive(value as TherapeuticAreaSlug)}
        orientation={desktop ? 'vertical' : 'horizontal'}
        className="mt-16 grid items-start gap-8 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)_minmax(0,340px)] lg:gap-10"
      >
        {/* Pills */}
        <Reveal className="order-2 min-w-0 lg:order-1">
          <Tabs.List
            aria-label="Therapeutic areas"
            className="scrollbar-none -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
          >
            {therapeuticAreas.map((area) => {
              const isActive = area.slug === active
              return (
                <Tabs.Trigger
                  key={area.slug}
                  value={area.slug}
                  className={cn(
                    'flex shrink-0 snap-start items-center gap-3 rounded-2xl border p-3 text-left transition-[background-color,border-color,box-shadow] duration-300 lg:w-full',
                    isActive
                      ? 'border-line bg-white shadow-card'
                      : 'border-transparent bg-canvas hover:border-line hover:bg-white',
                  )}
                >
                  <IconChip icon={area.icon} active={isActive} />
                  <span className="min-w-0 pr-2">
                    <span className="block font-semibold whitespace-nowrap text-ink">
                      {area.title}
                    </span>
                    <span className="hidden text-sm text-muted lg:line-clamp-1 lg:block">
                      {area.short}
                    </span>
                  </span>
                </Tabs.Trigger>
              )
            })}
          </Tabs.List>
        </Reveal>

        {/* Figure + hotspots */}
        <Reveal className="order-1 lg:order-2">
          <div className="relative mx-auto aspect-[2/3] w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[400px]">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-[radial-gradient(circle,var(--color-brand-100),transparent_65%)]"
            />
            <BodyFigure className="relative" />
            {therapeuticAreas.map((area) => {
              const isActive = area.slug === active
              return (
                <button
                  key={area.slug}
                  type="button"
                  onClick={() => setActive(area.slug)}
                  aria-label={`Show ${area.title} (${area.hotspotLabel})`}
                  aria-pressed={isActive}
                  className={cn(
                    'absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-[opacity,transform] duration-500 ease-out-quint',
                    isActive ? 'scale-125 opacity-100' : 'opacity-40 hover:opacity-80',
                  )}
                  style={{ left: `${area.hotspot.x}%`, top: `${area.hotspot.y}%` }}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute size-5 rounded-full bg-brand-400/60 animate-pulse-ring',
                      isActive && 'bg-aqua-500/60',
                    )}
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'relative size-3 rounded-full ring-4 transition-colors',
                      isActive
                        ? 'bg-ink ring-white shadow-[0_0_0_10px_rgb(63_152_220/0.25)]'
                        : 'bg-brand-600 ring-white/80',
                    )}
                  />
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Panel */}
        <div className="order-3 min-h-[28rem]">
          {therapeuticAreas.map((area) => (
            <Tabs.Content key={area.slug} value={area.slug} className="focus-visible:outline-none">
              <AreaPanel area={area} />
            </Tabs.Content>
          ))}
        </div>
      </Tabs.Root>
    </Section>
  )
}
