import { motion, useScroll, useSpring } from 'motion/react'
import { useId, useRef } from 'react'
import { Section, SectionHeader } from '@/components/layout/Section'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { IconChip } from '@/components/ui/IconChip'
import { values, valuesHeading } from '@/data/home'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'

// Sine wave across a 1200×200 box: peaks at x=150 and 750, troughs at 450 and 1050.
const W = 1200
const WAVE = Array.from({ length: 121 }, (_, i) => {
  const x = (i / 120) * W
  const y = 100 - 60 * Math.sin((x / W) * Math.PI * 4)
  return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
}).join(' ')

const NODE_X = [12.5, 37.5, 62.5, 87.5]

/** Dotted wave that draws as you scroll, with four value nodes alternating above and below it. */
export function ValuesWave() {
  const ref = useRef<HTMLDivElement>(null)
  const maskId = useId().replace(/[^a-zA-Z0-9]/g, '')
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'center 45%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24 })

  return (
    <Section variant="canvas">
      <SectionHeader eyebrow={valuesHeading.eyebrow} title={valuesHeading.title} align="center" />

      {/* Desktop: wave */}
      <div
        ref={ref}
        className="relative mx-auto mt-48 mb-32 hidden aspect-[6/1] max-w-5xl md:block"
      >
        <svg
          viewBox={`0 0 ${W} 200`}
          className="absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <mask id={maskId}>
              <motion.rect
                x="0"
                y="-20"
                width={W}
                height="240"
                fill="#fff"
                style={{ scaleX: reduced ? 1 : progress, transformOrigin: '0px 0px' }}
              />
            </mask>
          </defs>
          <path
            d={WAVE}
            fill="none"
            stroke="var(--color-line)"
            strokeWidth="2"
            strokeDasharray="1 12"
            strokeLinecap="round"
          />
          <path
            d={WAVE}
            fill="none"
            stroke="var(--color-brand-500)"
            strokeWidth="3"
            strokeDasharray="1 12"
            strokeLinecap="round"
            mask={`url(#${maskId})`}
          />
        </svg>
        {values.map((value, i) => {
          const above = i % 2 === 0
          return (
            <motion.div
              key={value.title}
              className="absolute w-48 -translate-x-1/2"
              style={{ left: `${NODE_X[i]}%`, top: above ? '20%' : '80%' }}
              initial={{ opacity: 0, y: above ? -12 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className={cn(
                  'flex flex-col items-center text-center',
                  above ? '-translate-y-full flex-col-reverse' : '',
                )}
              >
                <span
                  className={cn(
                    'relative z-10 flex size-4 items-center justify-center rounded-full bg-white ring-1 ring-brand-300',
                    above ? 'translate-y-1/2' : '-translate-y-1/2',
                  )}
                >
                  <span className="size-2 rounded-full bg-brand-500" />
                </span>
                <div className={cn('flex flex-col items-center', above ? 'mb-2' : 'mt-2')}>
                  <IconChip icon={value.icon} />
                  <h3 className="mt-3 font-sans text-lg font-semibold">{value.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{value.body}</p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Mobile: vertical list */}
      <Stagger
        as="ol"
        className="relative mt-12 space-y-8 border-l border-dashed border-brand-300 pl-8 md:hidden"
      >
        {values.map((value) => (
          <StaggerItem as="li" key={value.title} className="relative">
            <span
              className="absolute top-3 -left-[2.4rem] size-3 rounded-full bg-brand-500 ring-4 ring-canvas"
              aria-hidden="true"
            />
            <div className="flex items-start gap-4">
              <IconChip icon={value.icon} />
              <div>
                <h3 className="font-sans text-lg font-semibold">{value.title}</h3>
                <p className="text-sm text-ink-soft">{value.body}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
