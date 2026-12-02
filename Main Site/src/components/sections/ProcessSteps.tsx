import { motion } from 'motion/react'
import { Section, SectionHeader } from '@/components/layout/Section'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { IconChip } from '@/components/ui/IconChip'
import { processHeading, processSteps } from '@/data/science'
import { EASE_IN_OUT } from '@/lib/motion'

const rows = [processSteps.slice(0, 3), processSteps.slice(3, 6)]

export function ProcessSteps() {
  return (
    <Section variant="tint">
      <SectionHeader
        eyebrow={processHeading.eyebrow}
        title={processHeading.title}
        body={processHeading.body}
      />
      <div className="mt-16 space-y-5">
        {rows.map((row, r) => (
          <div key={r} className="relative">
            {/* connecting line through the step markers */}
            <motion.span
              aria-hidden="true"
              className="absolute top-[2.35rem] right-8 left-8 hidden h-px origin-left bg-brand-300 md:block"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.4, ease: EASE_IN_OUT, delay: 0.2 }}
            />
            <Stagger as="ol" stagger={0.12} className="relative grid gap-5 md:grid-cols-3">
              {row.map((step, i) => {
                const n = r * 3 + i + 1
                return (
                  <StaggerItem
                    as="li"
                    key={step.title}
                    className="rounded-[var(--radius-card)] border border-line bg-white p-7 shadow-card"
                  >
                    <div className="flex items-center justify-between">
                      <span className="relative z-10 rounded-full bg-tint px-3 py-1 font-display text-sm font-medium text-brand-700 ring-4 ring-white">
                        {String(n).padStart(2, '0')}
                      </span>
                      <IconChip icon={step.icon} />
                    </div>
                    <h3 className="mt-8 text-h3">{step.title}</h3>
                    <p className="mt-2 text-ink-soft">{step.body}</p>
                  </StaggerItem>
                )
              })}
            </Stagger>
          </div>
        ))}
      </div>
    </Section>
  )
}
