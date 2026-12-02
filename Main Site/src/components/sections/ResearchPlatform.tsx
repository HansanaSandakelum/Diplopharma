import { motion, useMotionValue, useSpring } from 'motion/react'
import type { MouseEvent } from 'react'
import { GlassArt } from '@/components/art/GlassArt'
import { Section, SectionHeader } from '@/components/layout/Section'
import { Float } from '@/components/motion/Float'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { researchPlatform, researchPlatformHeading } from '@/data/science'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { ArtName } from '@/types/content'

/** Card whose glass render tilts gently toward the cursor. */
function PlatformCard({ title, body, art }: { title: string; body: string; art: ArtName }) {
  const reduced = useReducedMotion()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 120, damping: 18 })
  const rotateY = useSpring(ry, { stiffness: 120, damping: 18 })

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    ry.set(px * 16)
    rx.set(-py * 16)
  }
  const reset = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-[linear-gradient(155deg,white_45%,var(--color-brand-50))] p-8 shadow-card transition-[box-shadow,border-color] duration-300 hover:border-brand-200 hover:shadow-card-hover md:min-h-[340px] md:p-10"
    >
      <div className="order-2 md:order-1 md:max-w-[58%]">
        <h3 className="text-h3">{title}</h3>
        <p className="mt-3 text-ink-soft">{body}</p>
      </div>
      <motion.div
        aria-hidden="true"
        className="order-1 mx-auto mb-6 w-1/2 [perspective:800px] md:absolute md:right-[3%] md:bottom-[5%] md:mb-0 md:w-[46%]"
        style={{ rotateX, rotateY }}
      >
        <Float duration={7.5} distance={6}>
          <GlassArt
            name={art}
            className="transition-transform duration-700 ease-out-quint group-hover:scale-105"
          />
        </Float>
      </motion.div>
    </div>
  )
}

export function ResearchPlatform() {
  return (
    <Section variant="canvas" id="research-platform">
      <SectionHeader
        eyebrow={researchPlatformHeading.eyebrow}
        title={researchPlatformHeading.title}
        body={researchPlatformHeading.body}
      />
      <Stagger className="mt-14 grid gap-5 md:grid-cols-2">
        {researchPlatform.map((item) => (
          <StaggerItem key={item.title}>
            <PlatformCard {...item} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
