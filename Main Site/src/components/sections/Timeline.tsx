import { motion, useScroll, useTransform } from 'motion/react'
import { useLayoutEffect, useRef, useState } from 'react'
import { Container } from '@/components/layout/Container'
import { SectionHeader } from '@/components/layout/Section'
import { milestones } from '@/data/about'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { Milestone } from '@/types/content'

function MilestoneCard({ milestone, index }: { milestone: Milestone; index: number }) {
  return (
    <li className="relative w-[78vw] max-w-[340px] shrink-0 snap-start pt-10 lg:w-[340px]">
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 flex size-5 items-center justify-center rounded-full bg-white ring-1 ring-brand-300"
      >
        <span className="size-2 rounded-full bg-brand-500" />
      </span>
      <div className="rounded-[var(--radius-card)] border border-line bg-white p-7 shadow-card">
        <p className="font-display text-3xl font-medium tracking-[-0.03em] text-brand-600">
          {milestone.year}
        </p>
        <h3 className="mt-4 text-h3">{milestone.title}</h3>
        <p className="mt-2 text-ink-soft">{milestone.body}</p>
        <p className="mt-6 text-xs text-muted">{String(index + 1).padStart(2, '0')}</p>
      </div>
    </li>
  )
}

const header = (
  <SectionHeader eyebrow="Our Story" title={'Milestones on the way\nto better medicine.'} />
)

function SwipeTimeline() {
  return (
    <section className="bg-surface py-24 md:py-32">
      <Container>{header}</Container>
      <ul
        className="scrollbar-none mt-12 flex snap-x gap-5 overflow-x-auto px-gutter pb-4 md:px-gutter-md"
        data-lenis-prevent-horizontal
      >
        {milestones.map((m, i) => (
          <MilestoneCard key={`${m.title}-${i}`} milestone={m} index={i} />
        ))}
      </ul>
    </section>
  )
}

function PinnedTimeline() {
  const outerRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const [distance, setDistance] = useState(0)

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth + 80))
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    return () => ro.disconnect()
  }, [])

  const { scrollYProgress } = useScroll({ target: outerRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.05, 1])

  return (
    <section
      ref={outerRef}
      className="relative bg-surface"
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <Container>{header}</Container>
        <div className="relative mt-14">
          <div className="absolute top-[9px] right-0 left-0 h-px bg-line" aria-hidden="true" />
          <motion.div
            aria-hidden="true"
            className="absolute top-[9px] right-0 left-0 h-px origin-left bg-brand-500"
            style={{ scaleX: lineScale }}
          />
          <motion.ul
            ref={trackRef}
            style={{ x }}
            className="flex gap-6 pr-10 pl-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))]"
          >
            {milestones.map((m, i) => (
              <MilestoneCard key={`${m.title}-${i}`} milestone={m} index={i} />
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}

/**
 * Story timeline. On large screens it pins and scrolls horizontally as you scroll
 * down; on small screens (or with reduced motion) it is a swipeable row.
 */
export function Timeline() {
  const desktop = useMediaQuery('(min-width: 1024px)')
  const reduced = useReducedMotion()
  return desktop && !reduced ? <PinnedTimeline /> : <SwipeTimeline />
}
