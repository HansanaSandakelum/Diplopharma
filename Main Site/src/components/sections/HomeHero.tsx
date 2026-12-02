import { motion } from 'motion/react'
import { GlassArt } from '@/components/art/GlassArt'
import { Container } from '@/components/layout/Container'
import { CountUp } from '@/components/motion/CountUp'
import { Float } from '@/components/motion/Float'
import { Parallax } from '@/components/motion/Parallax'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { Button } from '@/components/ui/Button'
import { Media } from '@/components/ui/Media'
import { homeHero } from '@/data/home'
import { heroStats } from '@/data/stats'
import { EASE_OUT } from '@/lib/motion'

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-canvas pt-32 pb-20 md:pt-40 lg:pb-28">
      {/* faint glass molecule floating behind the copy */}
      <Float
        className="pointer-events-none absolute top-[18%] -left-24 w-[420px] opacity-25 md:-left-16"
        duration={8}
      >
        <GlassArt name="molecule" />
      </Float>

      <Container className="relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <SplitHeading
            as="h1"
            text={homeHero.title}
            immediate
            delay={0.15}
            className="max-w-[12ch] sm:max-w-none"
          />
          <motion.p
            className="mt-7 max-w-lg text-lg text-ink-soft"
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
            <Button to={homeHero.primary.to} arrow>
              {homeHero.primary.label}
            </Button>
            <Button to={homeHero.secondary.to} variant="secondary">
              {homeHero.secondary.label}
            </Button>
          </motion.div>

          <motion.dl
            className="mt-14 grid max-w-lg grid-cols-3 divide-x divide-line border-t border-line pt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.75 }}
          >
            {heroStats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-1 px-4 first:pl-0">
                <dt className="text-sm text-muted">{stat.label}</dt>
                <dd className="font-display text-2xl font-medium text-ink sm:text-3xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative lg:col-span-6">
          <div
            aria-hidden="true"
            className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,var(--color-brand-200),transparent_65%)] opacity-80 blur-2xl"
          />
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: EASE_OUT }}
          >
            <Parallax offset={30} className="overflow-hidden rounded-[28px] shadow-card">
              <Media
                image={homeHero.image}
                priority
                className="aspect-[4/5] w-full sm:aspect-[5/5] lg:aspect-[4/5]"
              />
            </Parallax>
            {/* <Float className="absolute -bottom-8 -left-6 w-36 sm:w-44" delay={1} duration={6.5}>
              <GlassArt name="capsule" priority />
            </Float> */}
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
