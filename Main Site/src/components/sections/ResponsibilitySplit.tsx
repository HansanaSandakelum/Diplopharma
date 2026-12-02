import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { GlassArt } from '@/components/art/GlassArt'
import { Section, SectionHeader } from '@/components/layout/Section'
import { Float } from '@/components/motion/Float'
import { Reveal } from '@/components/motion/Reveal'
import { AccordionItem, AccordionRoot } from '@/components/ui/Accordion'
import { Button } from '@/components/ui/Button'
import { IconChip } from '@/components/ui/IconChip'
import { responsibilityHome } from '@/data/home'
import { EASE_OUT } from '@/lib/motion'

/** Accordion of commitments; the glass render on the right crossfades per open item. */
export function ResponsibilitySplit() {
  const { pillars } = responsibilityHome
  const [open, setOpen] = useState(pillars[0].id)
  const current = pillars.find((p) => p.id === open) ?? pillars[0]

  return (
    <Section variant="canvas">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeader eyebrow={responsibilityHome.eyebrow} title={responsibilityHome.title} />
          <Reveal className="mt-10">
            <AccordionRoot
              type="single"
              value={open}
              onValueChange={(value) => value && setOpen(value)}
              className="border-t border-line"
            >
              {pillars.map((pillar) => (
                <AccordionItem
                  key={pillar.id}
                  value={pillar.id}
                  title={pillar.title}
                  leading={<IconChip icon={pillar.icon} active={open === pillar.id} />}
                >
                  {pillar.body}
                </AccordionItem>
              ))}
            </AccordionRoot>
          </Reveal>
          <Reveal className="mt-10">
            <Button to={responsibilityHome.cta.to} variant="secondary" arrow>
              {responsibilityHome.cta.label}
            </Button>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-6">
          <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[28px] bg-[radial-gradient(circle_at_70%_20%,white,var(--color-tint)_65%)] lg:sticky lg:top-28">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={current.id}
                className="w-[70%]"
                initial={{ opacity: 0, scale: 0.94, filter: 'blur(6px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
                transition={{ duration: 0.7, ease: EASE_OUT }}
              >
                <Float duration={7}>
                  <GlassArt name={current.art} />
                </Float>
              </motion.div>
            </AnimatePresence>
            <p className="glass absolute bottom-5 left-5 rounded-full px-4 py-2 text-sm font-medium text-ink">
              {current.title}
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
