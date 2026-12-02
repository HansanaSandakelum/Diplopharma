import { GlassCells } from '@/components/art/GlassArt'
import { Container } from '@/components/layout/Container'
import { Parallax } from '@/components/motion/Parallax'
import { Reveal } from '@/components/motion/Reveal'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { Button } from '@/components/ui/Button'
import { finalCta } from '@/data/home'

interface CtaPanelProps {
  title?: string
  body?: string
  primary?: { label: string; to: string }
  secondary?: { label: string; to: string }
}

/** Full-width rounded panel over a soft cell render with a frosted card inside. */
export function CtaPanel({
  title = finalCta.title,
  body = finalCta.body,
  primary = finalCta.primary,
  secondary = finalCta.secondary,
}: CtaPanelProps) {
  return (
    <section className="bg-canvas py-16 md:py-24">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[28px] bg-brand-100 px-5 py-16 sm:px-10 md:py-24">
            <Parallax offset={40} className="absolute -inset-y-16 inset-x-0 -z-10">
              {finalCta.image.src ? (
                <picture>
                  {finalCta.image.avif && <source type="image/avif" srcSet={finalCta.image.avif} />}
                  <img
                    src={finalCta.image.src}
                    alt=""
                    width={finalCta.image.width}
                    height={finalCta.image.height}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              ) : (
                <GlassCells className="h-full w-full" />
              )}
            </Parallax>
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_50%,rgb(255_255_255/0.55),transparent_60%)]"
            />
            <div className="glass mx-auto max-w-2xl rounded-[var(--radius-card)] p-8 text-center shadow-glass md:p-12">
              <SplitHeading text={title} className="text-[clamp(1.75rem,3.2vw,2.75rem)]" />
              <p className="mx-auto mt-5 max-w-md text-ink-soft">{body}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button to={primary.to} arrow>
                  {primary.label}
                </Button>
                <Button to={secondary.to} variant="secondary">
                  {secondary.label}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
