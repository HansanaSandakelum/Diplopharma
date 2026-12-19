import * as RadixAccordion from '@radix-ui/react-accordion'
import { motion } from 'motion/react'
import { ArrowRight, ChevronDown, Search, X } from 'lucide-react'
import { useId, useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/Badge'
import { Input, Select } from '@/components/ui/Field'
import { phaseIndex, phaseLabel, phases, pipeline } from '@/data/pipeline'
import { areaTitle, therapeuticAreas } from '@/data/therapeuticAreas'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'
import type { Phase, PipelineProgram, TherapeuticAreaSlug } from '@/types/content'

const COLS =
  'md:grid-cols-[minmax(0,1.6fr)_minmax(0,1.1fr)_minmax(0,1.3fr)_minmax(0,0.9fr)_minmax(0,2fr)_40px]'

function PhaseBar({ phase }: { phase: Phase }) {
  const idx = phaseIndex(phase)
  return (
    <span className="block w-full">
      <span
        className="relative grid h-2 grid-cols-3 gap-0.5 overflow-hidden rounded-full"
        aria-hidden="true"
      >
        {phases.map((p) => (
          <span key={p.id} className="bg-brand-100" />
        ))}
        <motion.span
          className="absolute inset-y-0 left-0 origin-left rounded-full bg-linear-to-r from-brand-400 to-brand-600"
          style={{ width: `${((idx + 1) / phases.length) * 100}%` }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1, ease: EASE_OUT, delay: 0.1 }}
        />
      </span>
      <span className="mt-2 block text-xs font-medium text-brand-700">{phaseLabel(phase)}</span>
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
      <span className="text-xs text-muted md:hidden">{label}</span>
      <span>{children}</span>
    </span>
  )
}

function ProgramRow({ program }: { program: PipelineProgram }) {
  return (
    <RadixAccordion.Item
      value={program.code}
      className="border-b border-line bg-white md:bg-transparent"
    >
      <RadixAccordion.Header asChild>
        <h3
          className={cn(
            'grid gap-4 px-5 py-5 font-sans text-base font-normal transition-colors hover:bg-brand-50 md:items-center md:gap-6 md:px-4',
            COLS,
          )}
        >
          {/* The name links to the product page; it sits beside the expand button, never inside it. */}
          <Link
            to={`/products/${program.slug}`}
            className="self-start font-display font-medium text-ink underline-offset-4 hover:text-brand-700 hover:underline md:self-center"
          >
            {program.code}
          </Link>
          <RadixAccordion.Trigger className="group relative grid gap-4 pr-10 text-left md:col-span-5 md:grid-cols-subgrid md:items-center md:gap-6 md:pr-0">
            <span className="sr-only">Details for {program.code}: </span>
            <ChevronDown
              aria-hidden="true"
              strokeWidth={1.5}
              className="absolute top-0 right-0 size-5 text-muted transition-transform duration-300 group-data-[state=open]:rotate-180 md:hidden"
            />
            <Cell label="Form" className="text-ink-soft">
              {program.modality}
            </Cell>
            <Cell label="Use" className="text-ink">
              {program.indication}
            </Cell>
            <Cell label="Area">
              <Badge>{areaTitle(program.area)}</Badge>
            </Cell>
            <PhaseBar phase={program.phase} />
            <span
              aria-hidden="true"
              className="hidden size-9 items-center justify-center rounded-full border border-line bg-white transition-transform duration-300 group-data-[state=open]:rotate-180 md:inline-flex"
            >
              <ChevronDown strokeWidth={1.5} className="size-4" />
            </span>
          </RadixAccordion.Trigger>
        </h3>
      </RadixAccordion.Header>
      <RadixAccordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
        <div className={cn('grid gap-4 px-5 pb-6 md:gap-6 md:px-4', COLS)}>
          <div className="md:col-span-2 md:col-start-2 lg:col-span-3 lg:col-start-2">
            <p className="text-ink-soft">{program.summary}</p>
          </div>
          <div className="flex flex-col gap-3 text-sm md:col-span-2 lg:col-span-1">
            <Link
              to={`/products/${program.slug}`}
              className="inline-flex min-h-11 items-center gap-1.5 self-start rounded-full bg-ink px-4 font-medium text-white transition-colors hover:bg-night-2"
            >
              View product
              <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
              <span className="sr-only">: {program.code}</span>
            </Link>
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

interface PipelineTableProps {
  programs?: PipelineProgram[]
  filters?: boolean
}

/** Filterable pipeline list: by area, phase and program-code search. Rows expand for details. */
export function PipelineTable({ programs = pipeline, filters = true }: PipelineTableProps) {
  const id = useId()
  const [area, setArea] = useState<TherapeuticAreaSlug | 'all'>('all')
  const [phase, setPhase] = useState<Phase | 'all'>('all')
  const [query, setQuery] = useState('')

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return programs
      .filter((p) => area === 'all' || p.area === area)
      .filter((p) => phase === 'all' || p.phase === phase)
      .filter(
        (p) => !q || p.code.toLowerCase().includes(q) || p.indication.toLowerCase().includes(q),
      )
      .sort((a, b) => phaseIndex(b.phase) - phaseIndex(a.phase))
  }, [programs, area, phase, query])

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
              onChange={(e) => setArea(e.target.value as TherapeuticAreaSlug | 'all')}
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
              onChange={(e) => setPhase(e.target.value as Phase | 'all')}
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
                placeholder="Product name, e.g. Moly"
                className="pl-10"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setArea('all')
              setPhase('all')
              setQuery('')
            }}
            disabled={!filtered}
            className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-[10px] px-4 text-sm font-medium text-ink-soft transition-colors hover:bg-brand-50 hover:text-ink disabled:opacity-40"
          >
            <X aria-hidden="true" strokeWidth={1.5} className="size-4" />
            Reset
          </button>
        </div>
      )}

      <p className="mt-8 text-sm text-muted" role="status" aria-live="polite">
        Showing {visible.length} of {programs.length} programs
      </p>

      <div className="mt-4 overflow-hidden rounded-card border border-line bg-white md:bg-surface">
        <div
          className={cn(
            'hidden gap-6 border-b border-line bg-canvas px-4 py-3 text-xs font-medium text-muted md:grid',
            COLS,
          )}
          aria-hidden="true"
        >
          <span>Product</span>
          <span>Form</span>
          <span>Use</span>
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
        {visible.length > 0 ? (
          <RadixAccordion.Root type="multiple" className="-mb-px">
            {visible.map((program) => (
              <ProgramRow key={program.code} program={program} />
            ))}
          </RadixAccordion.Root>
        ) : (
          <p className="px-6 py-16 text-center text-ink-soft">No programs match these filters.</p>
        )}
      </div>
    </div>
  )
}
