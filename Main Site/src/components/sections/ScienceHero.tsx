import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { useRef } from 'react'
import { Container } from '@/components/layout/Container'
import { MegaWord } from '@/components/motion/MegaWord'
import { KeepEnglish } from '@/components/ui/KeepEnglish'
import { scienceHero } from '@/data/science'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { EASE_OUT } from '@/lib/motion'

/**
 * Full-bleed glass render with the giant "Science" word over it.
 * The image eases in from 1.08 scale and drifts slower than the page (parallax).
 */
export function ScienceHero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const wordY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const { image } = scienceHero

  return (
    <section ref={ref} aria-label="Science" className="bg-canvas pt-24 pb-6 md:pt-28">
      <Container className="max-w-360 px-3 md:px-6">
        <div className="relative isolate flex h-[min(82svh,820px)] min-h-115 items-center justify-center overflow-hidden rounded-[28px] bg-night md:rounded-[36px]">
          {/* image layer */}
          <motion.div
            className="absolute inset-x-0 top-[-10%] bottom-[-10%] -z-20"
            style={reduced ? undefined : { y }}
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.6, ease: EASE_OUT }}
          >
            <picture>
              {image.avif && <source type="image/avif" srcSet={image.avif} />}
              <img
                src={image.src ?? undefined}
                alt=""
                width={image.width}
                height={image.height}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </picture>
          </motion.div>

          {/* tone layers: keep the word legible and tie the render to the brand blue */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(11_24_38/0.15),rgb(11_24_38/0.55)_75%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-t from-night/70 via-transparent to-brand-900/20"
          />

          <motion.div style={reduced ? undefined : { y: wordY }} className="px-4 text-center">
            <motion.p
              className="mb-4 text-eyebrow font-medium tracking-[0.2em] text-brand-100 uppercase md:mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.3 }}
            >
              <KeepEnglish text={scienceHero.kicker} />
            </motion.p>
            <MegaWord text="Science" immediate delay={0.4} className="text-mega text-white" />
          </motion.div>

          <motion.a
            href="#science-intro"
            className="glass absolute bottom-5 left-1/2 inline-flex min-h-11 -translate-x-1/2 items-center gap-2 rounded-full px-4 text-sm whitespace-nowrap font-medium text-ink md:bottom-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 1 }}
          >
            Explore our research
            <ArrowDown aria-hidden="true" strokeWidth={1.5} className="size-4" />
          </motion.a>
        </div>
      </Container>
    </section>
  )
}
