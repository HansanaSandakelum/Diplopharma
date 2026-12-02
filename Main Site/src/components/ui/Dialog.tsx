import * as RadixDialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface DialogProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: ReactNode
  title: string
  /** Visually hide the title (it is still announced to screen readers) */
  hideTitle?: boolean
  description?: string
  children: ReactNode
  size?: 'md' | 'lg' | 'xl'
  /** Hide the close button (e.g. for a modal that requires a choice) */
  hideClose?: boolean
  className?: string
}

const sizes = { md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' }

export function Dialog({
  open,
  onOpenChange,
  trigger,
  title,
  hideTitle,
  description,
  children,
  size = 'md',
  hideClose,
  className,
}: DialogProps) {
  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <RadixDialog.Trigger asChild>{trigger}</RadixDialog.Trigger>}
      <RadixDialog.Portal>
        <RadixDialog.Overlay className="fixed inset-0 z-[90] bg-ink/45 backdrop-blur-sm data-[state=open]:animate-overlay-in" />
        <RadixDialog.Content
          data-lenis-prevent
          className={cn(
            'fixed top-1/2 left-1/2 z-[100] max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto',
            'rounded-[var(--radius-card)] bg-surface p-6 shadow-card-hover sm:p-8 data-[state=open]:animate-dialog-in',
            sizes[size],
            className,
          )}
        >
          <RadixDialog.Title className={cn('pr-12 text-h3', hideTitle && 'sr-only')}>
            {title}
          </RadixDialog.Title>
          {description ? (
            <RadixDialog.Description className="mt-2 text-ink-soft">
              {description}
            </RadixDialog.Description>
          ) : (
            <RadixDialog.Description className="sr-only">{title}</RadixDialog.Description>
          )}
          <div className={cn(!hideTitle && 'mt-6')}>{children}</div>
          {!hideClose && (
            <RadixDialog.Close
              className="absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-full bg-white/90 text-ink transition-colors hover:bg-brand-100"
              aria-label="Close"
            >
              <X strokeWidth={1.5} className="size-5" />
            </RadixDialog.Close>
          )}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  )
}

export const DialogClose = RadixDialog.Close
