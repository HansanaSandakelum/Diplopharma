import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  Clock,
  Droplets,
  Factory,
  FlaskConical,
  MapPin,
  ShieldCheck,
  ShieldPlus,
  Star,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useRef, useState, type RefObject } from 'react'
import { Link, useParams } from 'react-router'
import { Container } from '@/components/layout/Container'
import { Seo } from '@/components/layout/Seo'
import { Reveal } from '@/components/motion/Reveal'
import { AccordionItem, AccordionRoot } from '@/components/ui/Accordion'
import { Badge } from '@/components/ui/Badge'
import { Media } from '@/components/ui/Media'
import { getProduct, phaseLabel, pipeline } from '@/data/pipeline'
import { disclaimers } from '@/data/site'
import { areaTitle, getArea } from '@/data/therapeuticAreas'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'
import { NotFoundContent } from '@/pages/NotFound/NotFoundPage'
import type { ImageRef, PipelineProgram, TherapeuticAreaSlug } from '@/types/content'

/* ------------------------------------------------------------------ */
/* Constants and helpers                                               */
/* ------------------------------------------------------------------ */

const COSMETIC_AREAS: TherapeuticAreaSlug[] = ['dry-sensitive-skin', 'acne-scalp', 'sun-even-tone']

/** Section headings: big and light, per the spec (font-weight 500). */
const H2 = 'font-medium text-[clamp(2rem,4vw,2.875rem)] leading-[1.1] tracking-[-0.02em]'

/** Dark pill link, used for Buy actions. */
const PILL_DARK =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-900 px-6 font-medium text-white transition-colors hover:bg-brand-800'

/** Icons for benefit tiles, used in order. */
const BENEFIT_ICONS: LucideIcon[] = [Droplets, Users, BadgeCheck, MapPin]

const QUALITY_MARKS = [
  { mark: 'GMP', label: 'ISO 22716' },
  { mark: 'ISO', label: 'ISO 9001:2015' },
  { mark: 'SLSI', label: 'SLSI GMP' },
]

const STANDARDS_COSMETIC: { icon: LucideIcon; text: string }[] = [
  { icon: ShieldCheck, text: 'ISO 22716 cosmetic GMP certified' },
  { icon: FlaskConical, text: 'ISO 9001:2015 quality management' },
  { icon: ClipboardCheck, text: 'Includes SLSI GMP certification' },
]

const STANDARDS_MEDICINE: { icon: LucideIcon; text: string }[] = [
  { icon: Factory, text: 'Designed around WHO GMP principles' },
  { icon: FlaskConical, text: 'QMS aligned to ICH Q10 and ISO 9001' },
  { icon: ShieldPlus, text: 'Released only after NMRA registration' },
]

const isEmbed = (url: string) => /youtube\.com|youtu\.be|vimeo\.com/.test(url)

const displayName = (product: PipelineProgram) => product.name ?? product.code

/** The product's own picture, or a branded placeholder using its area's illustration. */
function fallbackImage(product: PipelineProgram): ImageRef {
  return (
    product.image ??
    product.images?.[0] ?? {
      src: null,
      alt: displayName(product),
      hint: 'Product photo',
      art: getArea(product.area)?.art ?? 'capsule',
    }
  )
}

/** Muted looping video. Autoplays unless the visitor prefers reduced motion. */
function LoopVideo({ url, title, className }: { url: string; title: string; className?: string }) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (reduced) video.pause()
    else void video.play().catch(() => {})
  }, [reduced])

  if (isEmbed(url)) {
    return (
      <iframe
        src={url}
        title={title}
        className={className}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    )
  }
  return (
    <video
      ref={ref}
      src={url}
      muted
      loop
      playsInline
      autoPlay={!reduced}
      controls={reduced}
      aria-label={title}
      className={cn('object-cover', className)}
    />
  )
}

function Stars({ value, className }: { value: number; className?: string }) {
  const rounded = Math.round(value)
  return (
    <span className={cn('flex', className)} aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          strokeWidth={1.5}
          className={cn(
            'size-4',
            n <= rounded ? 'fill-brand-900 text-brand-900' : 'text-brand-300',
          )}
        />
      ))}
    </span>
  )
}

const average = (reviews: NonNullable<PipelineProgram['reviews']>) =>
  reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length

/* ------------------------------------------------------------------ */
/* 1. Hero: gallery + sticky buy panel                                 */
/* ------------------------------------------------------------------ */

function HeroGallery({ product }: { product: PipelineProgram }) {
  const name = displayName(product)
  const thumbs = product.images?.slice(1, 5) ?? []

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="overflow-hidden rounded-[28px] bg-brand-900">
        {product.videoUrl ? (
          <LoopVideo
            url={product.videoUrl}
            title={`${name} video`}
            className="aspect-[16/11] w-full"
          />
        ) : (
          <Media
            image={fallbackImage(product)}
            priority
            showHint={false}
            className="aspect-[16/11] w-full"
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
        )}
      </div>
      {thumbs.length > 0 && (
        <ul className="grid grid-cols-2 gap-4">
          {thumbs.map((image, i) => (
            <li key={`${image.src ?? 'img'}-${i}`} className="overflow-hidden rounded-[22px]">
              <Media
                image={image}
                showHint={false}
                className="aspect-video w-full"
                sizes="(min-width: 1024px) 30vw, 50vw"
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function BuyPanel({
  product,
  cosmetic,
  buyRef,
}: {
  product: PipelineProgram
  cosmetic: boolean
  buyRef: RefObject<HTMLDivElement | null>
}) {
  const name = displayName(product)
  const description = product.description ?? product.summary
  const canBuy = cosmetic && product.phase === 'available' && !!product.buyUrl
  const inDevelopment = product.phase === 'development'
  const pair = product.pairsWith ? getProduct(product.pairsWith) : undefined
  const formulation = product.formula?.body ?? product.ingredients?.join(', ')
  const reviews = product.reviews ?? []

  return (
    <div className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
      <Link
        to="/pipeline"
        className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-ink-soft hover:text-brand-700"
      >
        <ArrowLeft aria-hidden="true" strokeWidth={1.5} className="size-4" />
        Back to portfolio
      </Link>

      <div className="flex flex-wrap gap-2">
        <Badge>{areaTitle(product.area)}</Badge>
        <Badge tone="neutral">{phaseLabel(product.phase)}</Badge>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full border-[1.5px] border-brand-900 px-2.5 py-0.5 text-sm text-brand-900">
          {product.modality}
        </span>
        <h1 className="text-[clamp(1.75rem,3vw,2rem)] leading-[1.1] font-medium">{name}</h1>
      </div>

      {reviews.length > 0 ? (
        <p className="flex items-center gap-2 text-sm text-ink-soft">
          <Stars value={average(reviews)} />
          <a href="#reviews" className="underline underline-offset-2 hover:text-brand-700">
            {average(reviews).toFixed(1)} ({reviews.length}{' '}
            {reviews.length === 1 ? 'review' : 'reviews'})
          </a>
        </p>
      ) : (
        <p className="flex items-center gap-2 text-sm text-ink-soft">
          <Stars value={0} />
          <a href="#reviews" className="underline underline-offset-2 hover:text-brand-700">
            No reviews yet
          </a>
        </p>
      )}

      <p className="text-[1.0625rem] leading-relaxed text-ink">{description}</p>

      {(product.price || cosmetic) && (
        <div className="flex flex-wrap items-center gap-3">
          {product.price && (
            <span className="text-[1.625rem] font-medium text-ink">{product.price}</span>
          )}
          {cosmetic && (
            <span className="rounded-full bg-aqua-300 px-2.5 py-1 text-xs font-semibold text-brand-900">
              Made in Sri Lanka
            </span>
          )}
        </div>
      )}

      {product.sizes && product.sizes.length > 0 && (
        <p className="text-sm text-ink">
          Available as {product.sizes.map((s) => s.label).join(' and ')}.
        </p>
      )}

      <div ref={buyRef}>
        {canBuy && (
          <a
            href={product.buyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(PILL_DARK, 'min-h-13 w-full text-[1.0625rem]')}
          >
            Buy now
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        {inDevelopment && (
          <div className="rounded-[20px] border border-brand-200 bg-brand-50 p-5">
            <p className="flex items-center gap-2 font-medium text-brand-800">
              <Clock aria-hidden="true" strokeWidth={1.5} className="size-4" />
              Coming soon
            </p>
            <p className="mt-2 text-sm text-ink-soft">
              {disclaimers.pipeline(disclaimers.pipelineDate)}
            </p>
          </div>
        )}
      </div>

      {cosmetic && (
        <p className="text-center text-[0.8125rem] text-muted">
          Made in our ISO 22716 certified unit in Mawanella.
        </p>
      )}

      {((product.highlights?.length ?? 0) > 0 || formulation) && (
        <AccordionRoot type="multiple" defaultValue={['benefits']} className="border-t border-line">
          {product.highlights && product.highlights.length > 0 && (
            <AccordionItem value="benefits" title="Benefits">
              <ul className="list-disc space-y-1.5 pl-5 text-ink">
                {product.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </AccordionItem>
          )}
          {formulation && (
            <AccordionItem value="formulation" title="Formulation">
              <p>{formulation}</p>
            </AccordionItem>
          )}
        </AccordionRoot>
      )}

      {pair && (
        <div className="flex items-center gap-4 rounded-[18px] bg-tint p-4">
          <Media
            image={{ ...fallbackImage(pair), alt: '' }}
            showHint={false}
            className="size-18 shrink-0 rounded-[14px] bg-white"
            imgClassName="w-[70%]"
            sizes="72px"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p className="font-semibold text-ink">Pairs well with {displayName(pair)}</p>
            <p className="text-sm text-ink-soft">{pair.description ?? pair.summary}</p>
            <Link
              to={`/products/${pair.slug}`}
              className="mt-1 inline-flex min-h-10 items-center self-end rounded-full border-[1.5px] border-brand-900 px-4 text-sm text-brand-900 transition-colors hover:bg-brand-900 hover:text-white"
            >
              View
              <span className="sr-only"> {displayName(pair)}</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 2. Photo banner with glass benefit tiles                            */
/* ------------------------------------------------------------------ */

const BRAND_IMAGE: ImageRef = {
  src: '/images/cta-glass.webp',
  avif: '/images/cta-glass.avif',
  alt: '',
  hint: 'Brand image',
}

function PhotoBanner({ product }: { product: PipelineProgram }) {
  const heading = product.bannerHeading ?? product.bannerVideo?.heading
  const tiles = product.benefitTiles?.slice(0, 4) ?? []
  if (!heading && tiles.length === 0) return null

  return (
    <section className="bg-canvas pb-4">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[32px] bg-brand-700 px-5 pt-20 pb-4 md:px-10 md:pt-32">
          {product.bannerVideo ? (
            <LoopVideo
              url={product.bannerVideo.videoUrl}
              title={heading ?? displayName(product)}
              className="absolute inset-0 -z-20 h-full w-full"
            />
          ) : (
            <Media
              image={BRAND_IMAGE}
              showHint={false}
              className="absolute inset-0 -z-20 h-full w-full"
              sizes="100vw"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-b from-brand-900/55 to-brand-900/80"
          />
          {heading && (
            <h2
              className={cn(
                'max-w-4xl text-[clamp(2.25rem,5vw,3.25rem)] leading-[1.08] font-medium text-white',
                tiles.length > 0 ? 'mb-16 md:mb-28' : 'mb-16',
              )}
            >
              {heading}
            </h2>
          )}
          {tiles.length > 0 && (
            <ul className="grid gap-8 rounded-[22px] bg-white/15 p-6 text-white backdrop-blur-md sm:grid-cols-2 md:p-10 lg:grid-cols-4">
              {tiles.map((tile, i) => {
                const Icon = BENEFIT_ICONS[i % BENEFIT_ICONS.length]
                return (
                  <li key={tile.title} className="flex flex-col gap-3">
                    <Icon aria-hidden="true" strokeWidth={1.25} className="size-11" />
                    <p className="text-[1.1875rem] font-semibold">{tile.title}</p>
                    <p className="leading-relaxed text-brand-100">{tile.text}</p>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 3. Formula cards                                                    */
/* ------------------------------------------------------------------ */

function FormulaBlock({ product }: { product: PipelineProgram }) {
  const { formula, explainer } = product
  if (!formula) return null

  return (
    <section className="bg-canvas pt-4 pb-24">
      <Container
        className={cn(
          'grid gap-4',
          formula.image && 'lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]',
        )}
      >
        {formula.image && (
          <Reveal className="overflow-hidden rounded-[28px]">
            <Media
              image={formula.image}
              showHint={false}
              className="h-full min-h-80 w-full lg:min-h-[32rem]"
            />
          </Reveal>
        )}
        <Reveal
          delay={0.1}
          className="grid items-center gap-10 rounded-[28px] bg-brand-900 px-6 py-12 text-white md:px-12 md:py-18 lg:grid-cols-2"
        >
          <div className="flex flex-col gap-5">
            <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.12] font-medium text-white">
              {formula.heading}
            </h2>
            <p className="text-[1.0625rem] leading-relaxed text-brand-100">{formula.body}</p>
            <Link
              to={`/therapeutic-areas/${product.area}`}
              className="inline-flex min-h-11 items-center gap-2 self-start text-white underline-offset-4 hover:underline"
            >
              Learn more
              <span className="sr-only"> about {areaTitle(product.area)}</span>
              <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
            </Link>
          </div>
          {explainer && (
            <div>
              <p className="sr-only">{explainer.heading}</p>
              <Media
                image={explainer.image}
                showHint={false}
                className="aspect-[6/5] w-full rounded-[20px]"
              />
              {explainer.labels.length > 0 && (
                <ol className="mt-4 space-y-1 text-sm text-brand-200">
                  {explainer.labels.map((label, i) => (
                    <li key={label}>
                      <span className="mr-2 text-white">{i + 1}.</span>
                      {label}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 4. Routine + how to use, with collage                               */
/* ------------------------------------------------------------------ */

function RoutineSection({ product }: { product: PipelineProgram }) {
  const routine = product.routine ?? []
  if (routine.length === 0 && !product.howToUse) return null

  const name = displayName(product)
  const images = product.images ?? []
  const lead: ImageRef | undefined = product.videoUrl ? undefined : images[0]
  const square = product.videoUrl ? images[0] : images[1]
  const circle = product.videoUrl ? images[1] : images[2]
  const hasCollage = !!product.videoUrl || images.length > 0
  const firstLight = Math.ceil(routine.length / 2)

  return (
    <section className="bg-canvas pb-24">
      <Container>
        <h2 className={cn(H2, 'mx-auto max-w-3xl text-center')}>The {name} routine</h2>
        <div
          className={cn(
            'mt-12 grid gap-8',
            hasCollage && 'lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]',
          )}
        >
          <div className={cn('flex flex-col gap-8', !hasCollage && 'mx-auto w-full max-w-2xl')}>
            {routine.length > 0 && (
              <ol className="flex flex-col gap-8 border-l-2 border-brand-900 pl-7">
                {routine.map((step, i) => {
                  const light = i >= firstLight
                  return (
                    <li key={step.label} className={cn(light && 'opacity-80')}>
                      <p className="mb-2 flex flex-wrap items-center gap-2.5">
                        <span
                          className={cn(
                            'rounded-full px-3 py-1 text-sm',
                            light ? 'bg-brand-200 text-brand-900' : 'bg-brand-900 text-white',
                          )}
                        >
                          {step.label}
                        </span>
                        <span className="text-[1.0625rem] font-medium text-ink">{step.title}</span>
                      </p>
                      <p className="text-ink-soft">{step.text}</p>
                    </li>
                  )
                })}
              </ol>
            )}
            {product.howToUse && (
              <div className="rounded-[20px] bg-tint p-6">
                <p className="font-semibold text-ink">How to use</p>
                <p className="mt-1 text-ink-soft">{product.howToUse}</p>
              </div>
            )}
          </div>

          {hasCollage && (
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 overflow-hidden rounded-[26px] bg-brand-900">
                {product.videoUrl ? (
                  <LoopVideo
                    url={product.videoUrl}
                    title={`${name} video`}
                    className="aspect-[16/10] w-full"
                  />
                ) : (
                  lead && <Media image={lead} showHint={false} className="aspect-[16/10] w-full" />
                )}
              </div>
              {square && (
                <Media
                  image={square}
                  showHint={false}
                  className="aspect-square w-full rounded-[22px]"
                />
              )}
              {circle && (
                <Media
                  image={circle}
                  showHint={false}
                  className="aspect-square w-full rounded-full"
                />
              )}
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 5. Ingredients accordion + quality badges                           */
/* ------------------------------------------------------------------ */

function RoundBadge({ mark, label, muted }: { mark: string; label: string; muted?: boolean }) {
  return (
    <li className={cn('flex items-center gap-3', muted ? 'text-ink-soft' : 'text-ink')}>
      <span
        aria-hidden="true"
        className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-brand-900 text-[0.6875rem] font-semibold"
      >
        {mark}
      </span>
      {label}
    </li>
  )
}

function IngredientsSection({
  product,
  cosmetic,
}: {
  product: PipelineProgram
  cosmetic: boolean
}) {
  const items = product.ingredientDetails ?? []
  if (items.length === 0) return null
  const freeOf = product.freeOf ?? []

  return (
    <section className="bg-canvas pb-24">
      <Container>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className={cn(H2, 'max-w-xl')}>What's inside {displayName(product)}</h2>
          <a
            href="#ingredients-list"
            className="inline-flex min-h-11 items-center gap-2 font-medium text-ink hover:text-brand-700"
          >
            View ingredients
            <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
          </a>
        </div>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Media
            image={fallbackImage(product)}
            showHint={false}
            className="aspect-square w-full max-w-lg justify-self-center rounded-full"
          />
          <div className="min-w-0">
            <AccordionRoot
              id="ingredients-list"
              type="single"
              collapsible
              defaultValue="ingredient-0"
              className="scroll-mt-28 border-t border-line"
            >
              {items.map((item, i) => (
                <AccordionItem
                  key={item.name}
                  value={`ingredient-${i}`}
                  title={
                    <span className="flex items-center justify-between gap-4">
                      <span className="font-medium">{item.name}</span>
                      {item.amount && (
                        <span className="text-[0.8125rem] tracking-wide text-ink-soft uppercase">
                          {item.amount}
                        </span>
                      )}
                    </span>
                  }
                >
                  {item.note ? <p>{item.note}</p> : null}
                </AccordionItem>
              ))}
            </AccordionRoot>

            {(cosmetic || freeOf.length > 0) && (
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {cosmetic &&
                  QUALITY_MARKS.map((q) => (
                    <RoundBadge key={q.label} mark={q.mark} label={q.label} />
                  ))}
                {freeOf.map((item) => (
                  <RoundBadge key={item} mark="Free" label={`Free of ${item}`} muted />
                ))}
              </ul>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 6. Comparison band                                                  */
/* ------------------------------------------------------------------ */

function CompareValue({ value }: { value: boolean | string | undefined }) {
  if (value === true) {
    return (
      <>
        <span aria-hidden="true">●</span>
        <span className="sr-only">Yes</span>
      </>
    )
  }
  if (value === false || value === undefined) {
    return (
      <>
        <span aria-hidden="true" className="text-brand-300">
          –
        </span>
        <span className="sr-only">No</span>
      </>
    )
  }
  return <>{value}</>
}

function ComparisonBand({ product }: { product: PipelineProgram }) {
  const c = product.comparison
  if (!c || c.rows.length === 0) return null
  const [oursLabel, othersLabel] = c.columns ?? [displayName(product), 'Others']
  const last = c.rows.length - 1

  return (
    <section className="bg-brand-900 text-white">
      <Container className="grid items-start gap-12 py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <h2 className={cn(H2, 'text-white')}>
          {c.heading ?? `How ${displayName(product)} compares`}
        </h2>
        <div className="min-w-0 overflow-x-auto rounded-[26px] border border-white/15 bg-white/8 px-5 py-4">
          <table className="w-full min-w-[32rem] border-collapse text-white">
            <thead>
              <tr>
                <th scope="col" className="px-2 py-4 text-left">
                  <span className="sr-only">Feature</span>
                </th>
                <th scope="col" className="rounded-t-2xl bg-white/12 px-2 py-4 font-medium">
                  <span className="rounded-full border-[1.5px] border-white px-3 py-1">
                    {oursLabel}
                  </span>
                </th>
                <th scope="col" className="px-2 py-4 font-medium">
                  {othersLabel}
                </th>
              </tr>
            </thead>
            <tbody>
              {c.rows.map((row, i) => (
                <tr key={row} className="border-t border-white/10">
                  <th scope="row" className="px-2 py-5 text-left font-normal text-brand-100">
                    {row}
                  </th>
                  <td
                    className={cn(
                      'bg-white/12 px-2 py-5 text-center',
                      i === last && 'rounded-b-2xl',
                    )}
                  >
                    <CompareValue value={c.ours[i]} />
                  </td>
                  <td className="px-2 py-5 text-center">
                    <CompareValue value={c.others[i]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 7. Size cards                                                       */
/* ------------------------------------------------------------------ */

function SizesSection({ product }: { product: PipelineProgram }) {
  const sizes = product.sizes ?? []
  if (sizes.length === 0) return null
  const image = fallbackImage(product)

  return (
    <section className="bg-canvas py-24">
      <Container>
        <h2 className={cn(H2, 'mb-10')}>Choose the size that suits you.</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {sizes.map((size) => (
            <li
              key={size.label}
              className="flex flex-col gap-5 rounded-[26px] bg-tint p-4 sm:flex-row sm:items-center"
            >
              <Media
                image={{ ...image, alt: '' }}
                showHint={false}
                className="aspect-square w-full shrink-0 rounded-[18px] sm:w-48"
                sizes="200px"
              />
              <div className="flex min-w-0 flex-col gap-2">
                <p className="text-2xl font-medium text-ink">{size.label}</p>
                {size.buyUrl && (
                  <a
                    href={size.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(PILL_DARK, 'mt-2 self-start')}
                  >
                    Buy
                    <span className="sr-only"> {size.label} (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 8. Standards tiles                                                  */
/* ------------------------------------------------------------------ */

function StandardsBand({ product, cosmetic }: { product: PipelineProgram; cosmetic: boolean }) {
  const name = displayName(product)
  const tiles = cosmetic ? STANDARDS_COSMETIC : STANDARDS_MEDICINE
  const line = cosmetic
    ? `${name} is made in our certified cosmetics unit in Mawanella, with the care we would want for our own family.`
    : `${name} is being developed at our new pharmaceutical facility in Mawanella.`

  return (
    <section className="bg-tint">
      <Container className="grid items-center gap-10 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div className="flex flex-col gap-5">
          <h2 className={H2}>Made to standards we can show.</h2>
          <p className="text-[1.0625rem] leading-relaxed text-ink-soft">{line}</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-3">
          {tiles.map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="flex flex-col items-center gap-3.5 rounded-[18px] bg-canvas px-4 py-8 text-center"
            >
              <Icon aria-hidden="true" strokeWidth={1.5} className="size-10 text-brand-900" />
              <span className="text-[0.9375rem] text-ink">{text}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 9. FAQ                                                              */
/* ------------------------------------------------------------------ */

function FaqSection({ product }: { product: PipelineProgram }) {
  const faqs = product.faqs ?? []
  if (faqs.length === 0) return null

  return (
    <section className="bg-canvas">
      <Container className="grid gap-12 py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <h2 className={H2}>
          Questions?
          <br />
          We're here to help.
        </h2>
        <AccordionRoot
          type="single"
          collapsible
          defaultValue="faq-0"
          className="min-w-0 border-t border-line"
        >
          {faqs.map((faq, i) => (
            <AccordionItem key={faq.question} value={`faq-${i}`} title={faq.question}>
              <p>{faq.answer}</p>
            </AccordionItem>
          ))}
        </AccordionRoot>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 10. Reviews                                                         */
/* ------------------------------------------------------------------ */

function ReviewsSection({ product }: { product: PipelineProgram }) {
  const reviews = product.reviews ?? []
  const has = reviews.length > 0
  const avg = has ? average(reviews) : 0
  const counts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => Math.round(r.rating) === star).length,
  }))

  return (
    <section id="reviews" className="scroll-mt-24 bg-brand-50">
      <Container className="flex flex-col items-center gap-8 pt-24 pb-36">
        <h2 className="text-center text-[clamp(1.875rem,3.5vw,2.5rem)] font-medium">
          Customer Reviews
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-10">
          <div className="flex items-center gap-3.5">
            <span className="text-[3.25rem] font-medium text-ink-soft">
              {has ? avg.toFixed(1) : '–'}
            </span>
            <span className="flex flex-col gap-1">
              <Stars value={avg} className="[&_svg]:size-5" />
              <span className="text-[0.9375rem] text-ink">
                {has
                  ? `Based on ${reviews.length} ${reviews.length === 1 ? 'review' : 'reviews'}`
                  : 'No reviews yet'}
              </span>
            </span>
          </div>
          <ul
            className="flex flex-col gap-1.5 border-line text-sm sm:border-l sm:pl-8"
            aria-label="Rating breakdown"
          >
            {counts.map(({ star, count }) => (
              <li key={star} className="flex items-center gap-3">
                <span className="w-8">
                  {star}
                  <span aria-hidden="true"> ★</span>
                  <span className="sr-only"> stars</span>
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-36 overflow-hidden rounded-full bg-line"
                >
                  <span
                    className="block h-full rounded-full bg-brand-900"
                    style={{ width: has ? `${(count / reviews.length) * 100}%` : '0%' }}
                  />
                </span>
                <span className="w-6 text-right">{count}</span>
              </li>
            ))}
          </ul>
        </div>

        {has ? (
          <ul className="grid w-full gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review, i) => (
              <li
                key={`${review.name}-${i}`}
                className="flex flex-col gap-3 rounded-[22px] border border-line bg-white p-6"
              >
                <Stars value={review.rating} />
                <span className="sr-only">Rated {review.rating} out of 5</span>
                <p className="text-ink">{review.text}</p>
                <p className="mt-auto text-sm font-medium text-ink-soft">{review.name}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="w-full rounded-[22px] border-2 border-dashed border-brand-200 p-10 text-center text-[1.0625rem] text-ink">
            Real customer reviews will appear here once people share them.
          </p>
        )}
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 11. Floating buy bar                                                */
/* ------------------------------------------------------------------ */

function FloatingBuyBar({
  product,
  target,
}: {
  product: PipelineProgram
  target: RefObject<HTMLDivElement | null>
}) {
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = target.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      // Show once the hero Buy button has scrolled up out of view.
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return (
    <div
      className={cn(
        'pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-end px-4 md:px-6',
        !reduced && 'transition-[opacity,transform] duration-300',
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
      )}
      aria-hidden={!visible}
    >
      <div className="pointer-events-auto flex w-full max-w-md items-center gap-3.5 rounded-full bg-brand-900/85 py-1.5 pr-1.5 pl-2 backdrop-blur-md">
        <Media
          image={{ ...fallbackImage(product), alt: '' }}
          showHint={false}
          className="size-11 shrink-0 rounded-full bg-brand-700"
          imgClassName="w-[70%]"
          sizes="44px"
        />
        <span className="min-w-0 flex-1 truncate text-white">{displayName(product)}</span>
        <a
          href={product.buyUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? undefined : -1}
          className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-medium text-brand-900 transition-colors hover:bg-brand-50"
        >
          Buy Now
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* More from the same area                                             */
/* ------------------------------------------------------------------ */

function MoreFromArea({ product }: { product: PipelineProgram }) {
  const others = pipeline
    .filter((p) => p.area === product.area && p.slug !== product.slug)
    .slice(0, 4)
  if (others.length === 0) return null

  return (
    <section className="bg-canvas py-24">
      <Container>
        <h2 className={cn(H2, 'mb-10')}>More from {areaTitle(product.area)}</h2>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {others.map((p) => (
            <li key={p.slug}>
              <Link
                to={`/products/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-white transition-shadow hover:shadow-card-hover"
              >
                <Media
                  image={{ ...fallbackImage(p), alt: '' }}
                  showHint={false}
                  className="aspect-square w-full"
                  sizes="(min-width: 1024px) 25vw, 50vw"
                />
                <span className="flex flex-1 flex-col gap-1 p-4">
                  <span className="font-medium text-ink group-hover:text-brand-700">
                    {displayName(p)}
                  </span>
                  <span className="text-sm text-ink-soft">{p.modality}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export default function ProductPage() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  const buyRef = useRef<HTMLDivElement>(null)
  if (!product) return <NotFoundContent />

  const cosmetic = COSMETIC_AREAS.includes(product.area)
  const showBuyBar = cosmetic && product.phase === 'available' && !!product.buyUrl

  return (
    <>
      <Seo
        title={displayName(product)}
        description={product.description ?? product.summary}
        path={`/products/${product.slug}`}
        image={product.images?.[0]?.src ?? product.image?.src}
      />

      <section className="bg-canvas pt-28 pb-20 md:pt-36">
        <Container className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-12">
          <HeroGallery product={product} />
          <BuyPanel product={product} cosmetic={cosmetic} buyRef={buyRef} />
        </Container>
      </section>

      <PhotoBanner product={product} />
      <FormulaBlock product={product} />
      <RoutineSection product={product} />
      <IngredientsSection product={product} cosmetic={cosmetic} />
      <ComparisonBand product={product} />
      <SizesSection product={product} />
      <StandardsBand product={product} cosmetic={cosmetic} />
      <FaqSection product={product} />
      <ReviewsSection product={product} />
      <MoreFromArea product={product} />

      {showBuyBar && <FloatingBuyBar key={product.slug} product={product} target={buyRef} />}
    </>
  )
}
