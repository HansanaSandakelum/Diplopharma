import useEmblaCarousel from 'embla-carousel-react'
import { ArrowLeft, ArrowRight, Play } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Container } from '@/components/layout/Container'
import { SectionHeader } from '@/components/layout/Section'
import { Reveal } from '@/components/motion/Reveal'
import { Dialog } from '@/components/ui/Dialog'
import { Media } from '@/components/ui/Media'
import { storiesHeading } from '@/data/home'
import { stories } from '@/data/stories'
import { cn } from '@/lib/cn'
import type { Story } from '@/types/content'

const isEmbed = (url: string) => /youtube\.com|youtu\.be|vimeo\.com/.test(url)

function StoryVideo({ story }: { story: Story }) {
  if (story.videoUrl) {
    return isEmbed(story.videoUrl) ? (
      <iframe
        src={story.videoUrl}
        title={story.title}
        className="aspect-video w-full rounded-xl"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    ) : (
      <video
        src={story.videoUrl}
        controls
        autoPlay
        className="aspect-video w-full rounded-xl bg-ink"
      />
    )
  }
  return (
    <div>
      <div className="relative overflow-hidden rounded-xl">
        <Media image={story.image} className="aspect-video w-full" showHint={false} />
        <div className="absolute inset-0 flex items-center justify-center bg-ink/20">
          <span className="rounded-full bg-white/85 px-4 py-2 text-sm font-medium text-ink backdrop-blur">
            Film coming soon
          </span>
        </div>
      </div>
      <blockquote className="mt-6 font-display text-xl leading-snug text-ink">
        “{story.quote}”
      </blockquote>
      <p className="mt-3 text-sm text-muted">
        {story.name} · {story.caption}
      </p>
    </div>
  )
}

interface StoriesCarouselProps {
  eyebrow?: string
  title?: string
  variant?: 'canvas' | 'surface'
}

/** Patient story cards in a draggable carousel. Each card opens its film in a dialog. */
export function StoriesCarousel({
  eyebrow = storiesHeading.eyebrow,
  title = storiesHeading.title,
  variant = 'surface',
}: StoriesCarouselProps) {
  const [emblaRef, embla] = useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps' })
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [active, setActive] = useState<Story | null>(null)

  const sync = useCallback(() => {
    if (!embla) return
    setCanPrev(embla.canScrollPrev())
    setCanNext(embla.canScrollNext())
  }, [embla])

  useEffect(() => {
    if (!embla) return
    embla.on('select', sync).on('reInit', sync)
    return () => {
      embla.off('select', sync).off('reInit', sync)
    }
  }, [embla, sync])

  return (
    <section
      className={cn(
        'overflow-hidden py-24 md:py-32',
        variant === 'surface' ? 'bg-surface' : 'bg-canvas',
      )}
      aria-roledescription="carousel"
      aria-label="Patient stories"
    >
      <Container>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          aside={
            <div className="flex gap-2 lg:justify-end">
              <button
                type="button"
                onClick={() => embla?.scrollPrev()}
                disabled={!canPrev}
                aria-label="Previous stories"
                className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-brand-300 hover:bg-brand-50 disabled:opacity-40"
              >
                <ArrowLeft strokeWidth={1.5} className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => embla?.scrollNext()}
                disabled={!canNext}
                aria-label="Next stories"
                className="inline-flex size-12 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-night-2 disabled:opacity-40"
              >
                <ArrowRight strokeWidth={1.5} className="size-5" />
              </button>
            </div>
          }
        />
      </Container>

      <Reveal className="mt-14">
        <div
          ref={emblaRef}
          className="overflow-hidden pl-6 md:pl-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))]"
        >
          <ul className="-ml-5 flex touch-pan-y">
            {stories.map((story, i) => (
              <li
                key={story.slug}
                className="min-w-0 shrink-0 grow-0 basis-[80%] pl-5 sm:basis-[46%] lg:basis-[31%]"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${stories.length}`}
              >
                <button
                  type="button"
                  onClick={() => setActive(story)}
                  className="group relative block w-full overflow-hidden rounded-[var(--radius-card)] text-left"
                  aria-label={`Watch ${story.title}: ${story.caption}, ${story.duration}`}
                >
                  <Media
                    image={story.image}
                    showHint={false}
                    className="aspect-[3/4] w-full transition-transform duration-700 ease-out-quint group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent"
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className="glass absolute top-5 left-5 inline-flex size-12 items-center justify-center rounded-full text-ink transition-transform duration-300 group-hover:scale-110"
                  >
                    <Play strokeWidth={1.5} className="ml-0.5 size-5 fill-ink" />
                  </span>
                  <div className="absolute inset-x-5 bottom-5 text-white">
                    <p className="font-display text-xl font-medium">{story.title}</p>
                    <p className="mt-1 flex items-center justify-between gap-3 text-sm text-white/85">
                      <span>{story.caption}</span>
                      <span className="tabular-nums">{story.duration}</span>
                    </p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Dialog
        open={active !== null}
        onOpenChange={(open) => !open && setActive(null)}
        title={active?.title ?? 'Patient story'}
        size="xl"
      >
        {active && <StoryVideo story={active} />}
      </Dialog>
    </section>
  )
}
