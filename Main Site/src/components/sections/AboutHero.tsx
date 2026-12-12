import { motion } from 'motion/react'
import { Container } from '@/components/layout/Container'
import { PageHero } from '@/components/layout/PageHero'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { Media } from '@/components/ui/Media'
import { aboutHero } from '@/data/about'
import { EASE_OUT } from '@/lib/motion'

/* About page hero, two versions (same split as HomeHero):
   the original PageHero with the floating sphere on phones and tablets (lg:hidden),
   the full-width background photo on big screens (hidden lg:flex). */
export function AboutHero() {
  return (
    <>
      <PageHero
        eyebrow={aboutHero.eyebrow}
        title={aboutHero.title}
        body={aboutHero.body}
        art="sphere"
        className="lg:hidden"
        titleClassName="text-h2"
        bodyClassName="text-base"
      />
      <DesktopAboutHero />
    </>
  )
}

/* Desktop: full-width background photo, same style as the home DesktopHero. */
function DesktopAboutHero() {
  return (
    <section className="relative isolate hidden items-center overflow-hidden bg-night pt-36 pb-2 md:pt-44 md:pb-28 lg:flex">
      {/* Full-width background photo */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: EASE_OUT }}
      >
        {/* Slow continuous zoom (Ken Burns); MotionConfig turns it off for reduced motion */}
        <motion.div
          className="h-full w-full"
          animate={{ scale: [1, 1.15] }}
          transition={{
            duration: 15,
            ease: 'easeInOut',
            repeat: Infinity,
            repeatType: 'reverse',
            delay: 1.4,
          }}
        >
          <Media
            image={aboutHero.image}
            priority
            sizes="100vw"
            showHint={false}
            className="h-full w-full"
          />
        </motion.div>
      </motion.div>

      {/* Overlay: mostly white on phones (text sits over the whole photo),
          on big screens a white fade behind the text on the left only, photo clear on the right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-white/95 via-white/85 to-white/60 lg:via-white/70 lg:via-40% lg:to-transparent lg:to-65%"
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

          <SplitHeading as="h1" text={aboutHero.title} immediate delay={0.15} className="font-bold lg:text-h2" />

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
