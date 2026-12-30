import * as RadixAccordion from '@radix-ui/react-accordion'
import { ArrowRight, ChevronDown, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { PhaseBar } from '@/components/sections/PipelineTable'
import { Badge } from '@/components/ui/Badge'
import { KeepEnglish } from '@/components/ui/KeepEnglish'
import { cosmeticPhases, type CosmeticProduct } from '@/data/cosmetics'
import { cn } from '@/lib/cn'

/** Like the PipelineTable columns, with a wider bar column for its four steps. */
const COLS =
  'lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,2.2fr)_40px]'

const rowId = (p: CosmeticProduct) => `${p.name} · ${p.form} · ${p.pack}`

function Cell({
  label,
  children,
  className,
}: {
  label: string
  children: ReactNode
  className?: string
}) {
  return (
    <span className={cn('flex flex-col gap-0.5', className)}>
      <span className="text-xs text-muted lg:hidden">{label}</span>
      <span>{children}</span>
    </span>
  )
}

/** The group these products belong to: its title fills the Area badge, its page is the "About" link. */
interface GroupProps {
  groupTitle: string
  groupTo: string
}

function ProductRow({
  product,
  index,
  groupTitle,
  groupTo,
}: { product: CosmeticProduct; index: number } & GroupProps) {
  return (
    <RadixAccordion.Item
      value={rowId(product)}
      className="border-b border-line bg-white lg:bg-transparent"
    >
      <RadixAccordion.Header asChild>
        <h4 className="font-sans text-base font-normal">
          <RadixAccordion.Trigger
            className={cn(
              'group grid w-full grid-cols-2 gap-3 px-5 py-4 text-left transition-colors hover:bg-brand-50 lg:items-center lg:gap-6 lg:px-4 lg:py-5',
              COLS,
            )}
          >
            <span className="col-span-2 flex items-center justify-between lg:col-span-1 lg:block">
              <span translate="no" className="notranslate font-display font-medium text-ink">
                {product.name}
              </span>
              <ChevronDown
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-5 text-muted transition-transform duration-300 group-data-[state=open]:rotate-180 lg:hidden"
              />
            </span>
            <Cell label="Form" className="text-ink-soft">
              {product.form}
            </Cell>
            <Cell label="Strength & pack" className="text-ink">
              <span translate="no" className="notranslate">
                {product.pack}
              </span>
            </Cell>
            <Cell label="Area">
              <Badge className="whitespace-normal">{groupTitle}</Badge>
            </Cell>
            <PhaseBar phase={product.phase} steps={cosmeticPhases} playOnMount index={index} />
            <span
              aria-hidden="true"
              className="hidden size-9 items-center justify-center rounded-full border border-line bg-white transition-transform duration-300 group-data-[state=open]:rotate-180 lg:inline-flex"
            >
              <ChevronDown strokeWidth={1.5} className="size-4" />
            </span>
          </RadixAccordion.Trigger>
        </h4>
      </RadixAccordion.Header>
      <RadixAccordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
        <div className={cn('grid gap-4 px-5 pb-6 lg:gap-6 lg:px-4', COLS)}>
          <div className="lg:col-span-3 lg:col-start-2">
            <p className="text-ink-soft">
              <KeepEnglish text={product.summary} />
            </p>
          </div>
          <div className="flex flex-col gap-3 text-sm lg:col-span-1">
            <Link
              to={groupTo}
              className="inline-flex min-h-11 items-center gap-1.5 font-medium text-brand-700 hover:text-ink"
            >
              About {groupTitle}
              <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
            </Link>
          </div>
        </div>
      </RadixAccordion.Content>
    </RadixAccordion.Item>
  )
}

function ProductRows({ products, ...group }: { products: CosmeticProduct[] } & GroupProps) {
  return (
    <RadixAccordion.Root type="multiple" className="-mb-px">
      {products.map((product, i) => (
        <ProductRow key={rowId(product)} product={product} index={i} {...group} />
      ))}
    </RadixAccordion.Root>
  )
}

function TableFrame({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-card border border-line bg-white lg:bg-surface">
      <div
        className={cn(
          'hidden items-end gap-6 border-b border-line bg-canvas px-4 py-3 text-xs font-medium text-muted lg:grid',
          COLS,
        )}
        aria-hidden="true"
      >
        <span>Product</span>
        <span>Form</span>
        <span>Strength &amp; pack</span>
        <span>Area</span>
        <span className="grid grid-cols-3 items-end gap-0.5">
          {cosmeticPhases.map((p) => (
            <span key={p.id} title={p.label}>
              {p.short}
            </span>
          ))}
        </span>
        <span />
      </div>
      {children}
    </div>
  )
}

function CategoryItem({
  category,
  products,
  ...group
}: { category: string; products: CosmeticProduct[] } & GroupProps) {
  return (
    <RadixAccordion.Item value={category} className="border-b border-line first:border-t">
      <RadixAccordion.Header asChild>
        <h3>
          <RadixAccordion.Trigger
            className={cn(
              // Wider than the row by its own padding, so the text and icon stay aligned with the dividers.
              'group -mx-2 flex w-[calc(100%+1rem)] items-center justify-between gap-6 rounded-full px-3 py-6 text-left font-display text-xl font-semibold text-ink md:-mx-3 md:w-[calc(100%+1.5rem)] md:px-4 md:py-7 md:text-2xl lg:-mx-7 lg:w-[calc(100%+3.5rem)] lg:px-7',
              'transition-[color,background-color,box-shadow,translate] duration-300',
              'motion-safe:hover:-translate-y-px hover:bg-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_22px_-10px_rgba(13,27,42,0.22)]',
              'motion-safe:focus-visible:-translate-y-px focus-visible:bg-white focus-visible:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_22px_-10px_rgba(13,27,42,0.22)]',
              // While open, the heading keeps the hover look.
              'data-[state=open]:bg-white data-[state=open]:text-brand-700 data-[state=open]:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_22px_-10px_rgba(13,27,42,0.22)] motion-safe:data-[state=open]:-translate-y-px',
              // On mobile the heading reaches the screen edge, so the focus ring sits inside it.
              'max-md:focus-visible:-outline-offset-2',
            )}
          >
            {category}
            <span
              aria-hidden="true"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line bg-brand-50 text-brand-700 transition duration-300 group-hover:border-brand-300 group-hover:shadow-card group-data-[state=open]:rotate-45 group-data-[state=open]:bg-brand-100"
            >
              <Plus strokeWidth={1.5} className="size-4" />
            </span>
          </RadixAccordion.Trigger>
        </h3>
      </RadixAccordion.Header>
      <RadixAccordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
        <div className="pb-8 md:pb-10">
          <TableFrame>
            <ProductRows products={products} {...group} />
          </TableFrame>
        </div>
      </RadixAccordion.Content>
    </RadixAccordion.Item>
  )
}

/** Cosmetic products in one expandable section per category. Looks like the grouped PipelineTable. */
export function CosmeticProductTable({
  products,
  ...group
}: { products: CosmeticProduct[] } & GroupProps) {
  const categories = [...new Set(products.map((p) => p.category))]
  return (
    <div>
      <p className="mt-8 text-sm text-muted">
        Showing {products.length} of {products.length} products
      </p>
      {/* Keyed by the first category so a different product list starts with its own first one open. */}
      <RadixAccordion.Root
        key={categories[0]}
        type="multiple"
        defaultValue={categories.slice(0, 1)}
        className="mt-4"
      >
        {categories.map((category) => (
          <CategoryItem
            key={category}
            category={category}
            products={products.filter((p) => p.category === category)}
            {...group}
          />
        ))}
      </RadixAccordion.Root>
    </div>
  )
}
