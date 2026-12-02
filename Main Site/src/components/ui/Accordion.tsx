import * as RadixAccordion from '@radix-ui/react-accordion'
import { Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export const AccordionRoot = RadixAccordion.Root

interface AccordionItemProps {
  value: string
  title: ReactNode
  children: ReactNode
  className?: string
  headingLevel?: 'h3' | 'h4'
  /** Content rendered before the title (e.g. an icon chip) */
  leading?: ReactNode
}

/** Hairline-divided accordion row with a plus icon that rotates into ×. */
export function AccordionItem({
  value,
  title,
  children,
  className,
  headingLevel = 'h3',
  leading,
}: AccordionItemProps) {
  return (
    <RadixAccordion.Item value={value} className={cn('border-b border-line', className)}>
      <RadixAccordion.Header asChild>
        {headingLevel === 'h3' ? (
          <h3 className="font-sans text-base font-medium">
            <Trigger leading={leading}>{title}</Trigger>
          </h3>
        ) : (
          <h4 className="font-sans text-base font-medium">
            <Trigger leading={leading}>{title}</Trigger>
          </h4>
        )}
      </RadixAccordion.Header>
      <RadixAccordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
        <div className={cn('pb-6 text-ink-soft', leading ? 'pl-14 pr-10' : 'pr-10')}>
          {children}
        </div>
      </RadixAccordion.Content>
    </RadixAccordion.Item>
  )
}

function Trigger({ children, leading }: { children: ReactNode; leading?: ReactNode }) {
  return (
    <RadixAccordion.Trigger className="group flex min-h-16 w-full items-center gap-4 py-5 text-left text-[1.0625rem] text-ink transition-colors hover:text-brand-700">
      {leading}
      <span className="flex-1">{children}</span>
      <span
        aria-hidden="true"
        className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line bg-white transition-[transform,background-color,color] duration-300 ease-out-quint group-hover:border-brand-300 group-data-[state=open]:rotate-45 group-data-[state=open]:bg-ink group-data-[state=open]:text-white"
      >
        <Plus strokeWidth={1.5} className="size-4" />
      </span>
    </RadixAccordion.Trigger>
  )
}
