import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Container } from '@/components/layout/Container'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { Button } from '@/components/ui/Button'
import { Media } from '@/components/ui/Media'
import { homeHero } from '@/data/home'
import { EASE_OUT } from '@/lib/motion'

export function HomeHero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((i) => (i + 1) % homeHero.images.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [current])

  return (
    <section className="relative isolate flex min-h-160 items-center overflow-hidden bg-night pt-32 pb-24 md:min-h-[90vh] md:pt-40">
      {/* Full-width background photos (slideshow) */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <AnimatePresence initial={false}>
          <motion.div
            key={current}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: EASE_OUT }}
          >
            <Media
              image={homeHero.images[current]}
              priority={current === 0}
              sizes="100vw"
              showHint={false}
              className="h-full w-full"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Blue overlay: dark on the left (for the text), clear on the right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-brand-900/95 via-brand-700/70 to-brand-500/10"
      />

      <Container className="relative w-full">
        <div className="max-w-2xl">
          <motion.p
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-eyebrow font-medium tracking-wide text-white uppercase backdrop-blur"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <span className="size-1.5 rounded-full bg-aqua-300" />
            {homeHero.eyebrow}
          </motion.p>

          <SplitHeading as="h1" text={homeHero.title} immediate delay={0.15} className="text-white" />

          <motion.p
            className="mt-7 max-w-lg text-lg text-white/85"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.45 }}
          >
            {homeHero.body}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.55 }}
          >
            <Button to={homeHero.primary.to} variant="light" arrow>
              {homeHero.primary.label}
            </Button>
            <Button
              to={homeHero.secondary.to}
              variant="ghost"
              className="border border-white/40 text-white hover:bg-white/10"
            >
              {homeHero.secondary.label}
            </Button>
          </motion.div>
        </div>
      </Container>

      {/* Slide dots */}
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
        {homeHero.images.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrent(i)}
            aria-label={`Show image ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-500 ${i === current ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'}`}
          />
        ))}
      </div>
    </section>
  )
}