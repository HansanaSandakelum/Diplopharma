import { ImageIcon } from 'lucide-react'
import { GlassArt } from '@/components/art/GlassArt'
import { cn } from '@/lib/cn'
import type { ImageRef } from '@/types/content'

interface MediaProps {
  image: ImageRef
  className?: string
  imgClassName?: string
  /** Above-the-fold images load eagerly with high priority */
  priority?: boolean
  sizes?: string
  /** Show the "image placeholder" label on the fallback */
  showHint?: boolean
}

/**
 * Responsive image with AVIF/WebP sources. While `image.src` is null it renders a
 * soft branded gradient with a glass illustration, so layouts never break.
 */
export function Media({
  image,
  className,
  imgClassName,
  priority,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  showHint = true,
}: MediaProps) {
  if (image.src) {
    return (
      <picture className={cn('block overflow-hidden', className)}>
        {image.avif && <source type="image/avif" srcSet={image.avif} sizes={sizes} />}
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          className={cn('h-full w-full object-cover', imgClassName)}
        />
      </picture>
    )
  }

  return (
    <div
      role={image.alt ? 'img' : undefined}
      aria-label={image.alt || undefined}
      aria-hidden={image.alt ? undefined : true}
      className={cn(
        'relative isolate flex items-center justify-center overflow-hidden',
        'bg-[radial-gradient(circle_at_70%_20%,var(--color-brand-100),transparent_60%),linear-gradient(160deg,var(--color-brand-50),var(--color-brand-200))]',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_90%,rgb(255_255_255/0.8),transparent_45%)]"
      />
      <GlassArt
        name={image.art ?? 'molecule'}
        className={cn('w-[58%] max-w-80 opacity-90', imgClassName)}
      />
      {showHint && (
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 truncate rounded-full bg-white/75 px-2.5 py-1 text-[0.6875rem] font-medium text-ink-soft backdrop-blur"
        >
          <ImageIcon strokeWidth={1.5} className="size-3.5 shrink-0" />
          <span className="truncate">{image.hint}</span>
        </span>
      )}
    </div>
  )
}
