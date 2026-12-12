import { motion } from 'motion/react'
import { Container } from '@/components/layout/Container'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { Media } from '@/components/ui/Media'
import { aboutHero } from '@/data/about'
import { EASE_OUT } from '@/lib/motion'

/* About page hero: full-width background photo, same style as the home DesktopHero. */
export function AboutHero() {
  return (
    <section className="relative isolate flex min-h-[75vh] items-center overflow-hidden bg-night pt-36 pb-20 md:pt-44 md:pb-28 lg:min-h-[85vh]">
      {/* Full-width background photo */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: EASE_OUT }}
      >
        <Media
          image={aboutHero.image}
          priority
          sizes="100vw"
          showHint={false}
          className="h-full w-full"
        />
      </motion.div>

      {/* Overlay: mostly white on phones (text sits over the whole photo),
          on big screens near-white on the left fading to a blue tint on the right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-white/95 via-white/85 to-brand-100/70 lg:via-brand-100/80 lg:to-brand-500/35"
      />

      <Container className="relative w-full">
        <div className="max-w-2xl">
          <motion.p
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-700/20 bg-white/60 px-4 py-1.5 text-eyebrow font-medium tracking-wide text-brand-700 uppercase backdrop-blur"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <span className="size-1.5 rounded-full bg-brand-500" />
            {aboutHero.eyebrow}
          </motion.p>

          <SplitHeading as="h1" text={aboutHero.title} immediate delay={0.15} className="font-bold" />

          <motion.p
            className="mt-7 max-w-lg text-lg text-ink-soft"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.45 }}
          >
            {aboutHero.body}
          </motion.p>
        </div>
      </Container>
    </section>
  )
}
