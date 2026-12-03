import { motion } from 'motion/react'
import { DotField } from '@/components/art/DotField'
import { EcgLine } from '@/components/art/EcgLine'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'

interface DarkStatementProps {
  lines: string[]
  /** `ecg`: heartbeat line across a drifting field. `ring`: circular particle disc. */
  variant?: 'ecg' | 'ring'
  as?: 'h2' | 'p'
}

/** Full-bleed night band with a giant two-line display statement. */
export function DarkStatement({ lines, variant = 'ecg', as = 'h2' }: DarkStatementProps) {
  const Tag = as === 'h2' ? motion.h2 : motion.p
  return (
    <section className="relative isolate overflow-hidden bg-night py-28 md:py-40">
      <DotField shape={variant === 'ring' ? 'ring' : 'field'} className="-z-10" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(18_36_58/0)_30%,var(--color-night)_80%)]"
      />
      {variant === 'ecg' && (
        <div className="absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2">
          <EcgLine />
        </div>
      )}
      <Tag
        aria-label={lines.join(' ')}
        className={cn(
          'mx-auto max-w-site px-gutter text-center font-display font-medium text-brand-200 md:px-gutter-md',
          'text-[clamp(2.25rem,9.5vw,9rem)] leading-[1] tracking-[-0.04em]',
        )}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
      >
        {lines.map((line) => (
          <span key={line} aria-hidden="true" className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className="block"
              variants={{
                hidden: { y: '110%' },
                visible: { y: '0%', transition: { duration: 1.1, ease: EASE_OUT } },
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </Tag>
    </section>
  )
}
