import * as RadixAccordion from '@radix-ui/react-accordion'
import { motion, PresenceContext } from 'motion/react'
import { ArrowRight, ChevronDown, Plus, Search, X } from 'lucide-react'
import { useId, useMemo, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Badge } from '@/components/ui/Badge'
import { Input, Select } from '@/components/ui/Field'
import { KeepEnglish } from '@/components/ui/KeepEnglish'
import { phaseIndex, phases, pipeline } from '@/data/pipeline'
import { areaTitle, therapeuticAreas } from '@/data/therapeuticAreas'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'
import type { Phase, PipelineProgram, TherapeuticAreaSlug } from '@/types/content'

export const COLS =
  'lg:grid-cols-[minmax(0,1.6fr)_minmax(0,0.8fr)_minmax(0,1.1fr)_minmax(0,0.9fr)_minmax(0,1.6fr)_40px]'

/** Several products share a name (e.g. cream and ointment), so rows are told apart by name, form and strength. */
const rowId = (p: PipelineProgram) => `${p.code} · ${p.modality} · ${p.indication}`

const barFill = {
  hidden: { scaleX: 0 },
  visible: (delay: number = 0) => ({
    scaleX: 1,
    transition: { duration: 2.8, ease: EASE_OUT, delay },
  }),
}

interface PlayOnMountProps {
  /** Fill the stage bar once the row's category has opened, instead of when it scrolls into view. */
  playOnMount?: boolean
  /** Row position, used to stagger the fills when playOnMount is set. */
  index?: number
}

interface PhaseBarProps<P extends string> extends PlayOnMountProps {
  phase: P
  /** Steps of the bar, in order; the pipeline stages unless given. */
  steps?: { id: P | Phase; label: string }[]
}

export function PhaseBar<P extends string = Phase>({
  phase,
  steps = phases,
  playOnMount = false,
  index = 0,
}: PhaseBarProps<P>) {
  const idx = steps.findIndex((s) => s.id === phase)
  const track = (
    // The track watches the viewport; the fill follows through variants, so its own scale never affects detection.
    <motion.span
      className="relative grid h-2 gap-0.5 overflow-hidden rounded-full"
      style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
      aria-hidden="true"
      initial="hidden"
      {...(playOnMount
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: { once: false, amount: 0.3 } })}
    >
      {steps.map((s) => (
        <span key={s.id} className="bg-brand-100" />
      ))}
      <motion.span
        className="absolute inset-y-0 left-0 origin-left rounded-full bg-linear-to-r from-brand-400 to-brand-600"
        style={{ width: `${((idx + 1) / steps.length) * 100}%`, originX: 0 }}
        variants={barFill}
        custom={playOnMount ? 0.35 + index * 0.05 : 0}
      />
    </motion.span>
  )
  return (
    <span className="block w-full">
      {playOnMount ? (
        // The page transition skips starting states on the first page load; opt out so the fill still plays.
        <PresenceContext.Provider value={null}>{track}</PresenceContext.Provider>
      ) : (
        track
      )}
      <span className="mt-2 block text-xs font-medium text-brand-700">
        {steps[idx]?.label ?? phase}
      </span>
    </span>
  )
}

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

function ProgramRow({
  program,
  playOnMount,
  index,
}: { program: PipelineProgram } & PlayOnMountProps) {
  return (
    <RadixAccordion.Item
      value={rowId(program)}
      className="border-b border-line bg-white lg:bg-transparent"
    >
      <RadixAccordion.Header asChild>
        <h3 className="font-sans text-base font-normal">
          <RadixAccordion.Trigger
            className={cn(
              'group grid w-full grid-cols-2 gap-3 px-5 py-4 text-left transition-colors hover:bg-brand-50 lg:items-center lg:gap-6 lg:px-4 lg:py-5',
              COLS,
            )}
          >
            <span className="col-span-2 flex items-center justify-between lg:col-span-1 lg:block">
              <span translate="no" className="notranslate font-display font-medium text-ink">
                {program.code}
              </span>
              <ChevronDown
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-5 text-muted transition-transform duration-300 group-data-[state=open]:rotate-180 lg:hidden"
              />
            </span>
            <Cell label="Form" className="text-ink-soft">
              {program.modality}
            </Cell>
            <Cell label="Strength & pack" className="text-ink">
              <span translate="no" className="notranslate">
                {program.indication}
              </span>
            </Cell>
            <Cell label="Area">
              <Badge className="max-lg:whitespace-normal">{areaTitle(program.area)}</Badge>
            </Cell>
            <PhaseBar phase={program.phase} playOnMount={playOnMount} index={index} />
            <span
              aria-hidden="true"
              className="hidden size-9 items-center justify-center rounded-full border border-line bg-white transition-transform duration-300 group-data-[state=open]:rotate-180 lg:inline-flex"
            >
              <ChevronDown strokeWidth={1.5} className="size-4" />
            </span>
          </RadixAccordion.Trigger>
        </h3>
      </RadixAccordion.Header>
      <RadixAccordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
        <div className={cn('grid gap-4 px-5 pb-6 lg:gap-6 lg:px-4', COLS)}>
          <div className="lg:col-span-3 lg:col-start-2">
            <p className="text-ink-soft">
              <KeepEnglish text={program.summary} />
            </p>
          </div>
          <div className="flex flex-col gap-3 text-sm lg:col-span-1">
            {program.partner && (
              <p>
                <span className="text-muted">Partner: </span>
                <span className="text-ink">{program.partner}</span>
              </p>
            )}
            <Link
              to={`/therapeutic-areas/${program.area}`}
              className="inline-flex min-h-11 items-center gap-1.5 font-medium text-brand-700 hover:text-ink"
            >
              About {areaTitle(program.area)}
              <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
            </Link>
          </div>
        </div>
      </RadixAccordion.Content>
    </RadixAccordion.Item>
  )
}

function ProgramRows({
  programs,
  playOnMount,
}: {
  programs: PipelineProgram[]
  playOnMount?: boolean
}) {
  return (
    <RadixAccordion.Root type="multiple" className="-mb-px">
      {programs.map((program, i) => (
        <ProgramRow key={rowId(program)} program={program} playOnMount={playOnMount} index={i} />
      ))}
    </RadixAccordion.Root>
  )
}

function TableFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-card border border-line bg-white lg:bg-surface',
        className,
      )}
    >
      <div
        className={cn(
          'hidden gap-6 border-b border-line bg-canvas px-4 py-3 text-xs font-medium text-muted lg:grid',
          COLS,
        )}
        aria-hidden="true"
      >
        <span>Product</span>
        <span>Form</span>
        <span>Strength &amp; pack</span>
        <span>Area</span>
        <span className="grid grid-cols-3 gap-0.5">
          {phases.map((p) => (
            <span key={p.id} className="truncate" title={p.label}>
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

function CategoryItem({ category, programs }: { category: string; programs: PipelineProgram[] }) {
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
            <ProgramRows programs={programs} playOnMount />
          </TableFrame>
        </div>
      </RadixAccordion.Content>
    </RadixAccordion.Item>
  )
}

interface PipelineTableProps {
  programs?: PipelineProgram[]
  filters?: boolean
  /** Show products in one expandable section per category; products without a category stay in a plain list. */
  grouped?: boolean
}

/** Filterable pipeline list: by area, phase and program-code search. Rows expand for details. */
export function PipelineTable({
  programs = pipeline,
  filters = true,
  grouped = false,
}: PipelineTableProps) {
  const id = useId()
  // Area and stage live in the URL, so menu links can open the table already filtered.
  // Without the filter bar the URL is ignored.
  const [params, setParams] = useSearchParams()
  const areaParam = filters ? params.get('area') : null
  const stageParam = filters ? params.get('stage') : null
  const area: TherapeuticAreaSlug | 'all' =
    therapeuticAreas.find((a) => a.slug === areaParam)?.slug ?? 'all'
  const phase: Phase | 'all' = phases.find((p) => p.id === stageParam)?.id ?? 'all'
  const [query, setQuery] = useState('')

  const setFilter = (name: 'area' | 'stage', value: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value === 'all') next.delete(name)
        else next.set(name, value)
        return next
      },
      { replace: true },
    )

  const reset = () => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.delete('area')
        next.delete('stage')
        return next
      },
      { replace: true },
    )
    setQuery('')
  }

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return programs
      .filter((p) => area === 'all' || p.area === area || p.alsoIn?.includes(area))
      .filter((p) => phase === 'all' || p.phase === phase)
      .filter(
        (p) => !q || p.code.toLowerCase().includes(q) || p.indication.toLowerCase().includes(q),
      )
      .sort((a, b) => phaseIndex(b.phase) - phaseIndex(a.phase))
  }, [programs, area, phase, query])

  // Category order comes from the source data, not from the stage-sorted visible list.
  const groups = useMemo(() => {
    if (!grouped) return []
    const categories = [...new Set(programs.flatMap((p) => p.category || []))]
    return categories
      .map((category) => ({ category, items: visible.filter((p) => p.category === category) }))
      .filter((g) => g.items.length > 0)
  }, [grouped, programs, visible])
  const ungrouped = grouped ? visible.filter((p) => !p.category) : visible

  const filtered = area !== 'all' || phase !== 'all' || query !== ''

  return (
    <div>
      {filters && (
        <div className="grid gap-4 rounded-card border border-line bg-white p-4 shadow-card md:grid-cols-[1fr_1fr_1.2fr_auto] md:items-end md:p-5">
          <div className="flex flex-col gap-2">
            <label htmlFor={`${id}-area`} className="text-sm font-medium text-ink">
              Therapeutic area
            </label>
            <Select
              id={`${id}-area`}
              value={area}
              onChange={(e) => setFilter('area', e.target.value)}
            >
              <option value="all">All areas</option>
              {therapeuticAreas.map((a) => (
                <option key={a.slug} value={a.slug}>
                  {a.title}
                </option>
              ))}
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor={`${id}-phase`} className="text-sm font-medium text-ink">
              Stage
            </label>
            <Select
              id={`${id}-phase`}
              value={phase}
              onChange={(e) => setFilter('stage', e.target.value)}
            >
              <option value="all">All stages</option>
              {phases.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor={`${id}-q`} className="text-sm font-medium text-ink">
              Search
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                strokeWidth={1.5}
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
              />
              <Input
                id={`${id}-q`}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Product name, e.g. Clobetasol"
                className="pl-10"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={reset}
            disabled={!filtered}
            className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-[10px] px-4 text-sm font-medium text-ink-soft transition-colors hover:bg-brand-50 hover:text-ink disabled:opacity-40"
          >
            <X aria-hidden="true" strokeWidth={1.5} className="size-4" />
            Reset
          </button>
        </div>
      )}

      <p className="mt-8 text-sm text-muted" role="status" aria-live="polite">
        Showing {visible.length} of {programs.length} products
      </p>

      {groups.length > 0 && (
        // Keyed by the first group so a different product list starts with its own first group open.
        <RadixAccordion.Root
          key={groups[0]?.category}
          type="multiple"
          defaultValue={groups.slice(0, 1).map((g) => g.category)}
          className="mt-4"
        >
          {groups.map((g) => (
            <CategoryItem key={g.category} category={g.category} programs={g.items} />
          ))}
        </RadixAccordion.Root>
      )}

      {(ungrouped.length > 0 || groups.length === 0) && (
        <TableFrame className="mt-4">
          {ungrouped.length > 0 ? (
            <ProgramRows programs={ungrouped} />
          ) : (
            <p className="px-6 py-16 text-center text-ink-soft">No products match these filters.</p>
          )}
        </TableFrame>
      )}
    </div>
  )
}
