import * as RadixDialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, ChevronDown, X, type LucideIcon } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { Button } from '@/components/ui/Button'
import {
  areasMenuHeadings,
  footerLinks,
  learnMore,
  mainAreas,
  plannedLabel,
} from '@/data/areasMenu'
import {
  countLabel,
  footerLinks as pipelineFooterLinks,
  headings as pipelineHeadings,
  pipelineAreas,
  pipelineMainAreas,
  stages,
} from '@/data/pipelineMenu'
import { mainNav } from '@/data/site'
import { therapeuticAreas } from '@/data/therapeuticAreas'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'
import { icons } from '@/lib/icons'
import { EASE_OUT } from '@/lib/motion'
import { Logo } from './Logo'

const extraLinks = [
  { label: 'Responsibility', to: '/responsibility' },
  { label: 'News & Insights', to: '/news' },
  { label: 'Patient Stories', to: '/patients' },
  { label: 'Contact', to: '/contact' },
]

const AREAS_PATH = '/therapeutic-areas'
const PIPELINE_PATH = '/pipeline'

const blueLink =
  'inline-flex min-h-11 items-center text-[14px] font-medium text-[#2563eb] underline-offset-4 hover:underline'

const rowClass = (active: boolean) =>
  cn(
    'flex min-h-14 items-center justify-between border-b border-line font-display text-[1.75rem] font-medium tracking-[-0.02em]',
    active ? 'text-brand-600' : 'text-ink',
  )

function AreasGroup({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="mb-2 text-[13px] font-normal text-muted">{heading}</p>
      <ul className="flex flex-col gap-1">{children}</ul>
    </div>
  )
}

interface AreasLinkProps {
  to: string
  icon: LucideIcon
  label: string
  short?: string
  planned?: boolean
  onNavigate: () => void
}

function AreasLink({ to, icon: Icon, label, short, planned, onNavigate }: AreasLinkProps) {
  return (
    <li>
      <Link to={to} onClick={onNavigate} className="group flex min-h-11 gap-3 py-2.5">
        <Icon
          size={18}
          strokeWidth={1.5}
          className="mt-0.5 shrink-0 text-muted"
          aria-hidden="true"
        />
        <span className="flex min-w-0 flex-col">
          <span className="flex flex-wrap items-baseline gap-x-2">
            <span className="text-[15px] font-normal text-ink transition-colors group-hover:text-[#2563eb]">
              {label}
            </span>
            {planned && (
              <span className="text-[11px] font-medium text-[#2563eb]">{plannedLabel}</span>
            )}
          </span>
          {short && <span className="mt-0.5 text-[12.5px] leading-snug text-muted">{short}</span>}
        </span>
      </Link>
    </li>
  )
}

interface SectionContentProps {
  onNavigate: () => void
}

/** Same content as the desktop "Therapeutic Areas" dropdown. */
function AreasContent({ onNavigate }: SectionContentProps) {
  return (
    <>
      <div className="grid gap-6 md:grid-cols-3">
        <AreasGroup heading={areasMenuHeadings.mainAreas}>
          {mainAreas.map((area) => (
            <AreasLink key={area.to} {...area} onNavigate={onNavigate} />
          ))}
        </AreasGroup>
        <AreasGroup heading={areasMenuHeadings.therapeuticAreas}>
          {therapeuticAreas.map((area) => (
            <AreasLink
              key={area.slug}
              to={`${AREAS_PATH}/${area.slug}`}
              icon={icons[area.icon]}
              label={area.title}
              short={area.short}
              onNavigate={onNavigate}
            />
          ))}
        </AreasGroup>
        <AreasGroup heading={areasMenuHeadings.learnMore}>
          {learnMore.map((link) => (
            <AreasLink key={link.to} {...link} onNavigate={onNavigate} />
          ))}
        </AreasGroup>
      </div>
      <Link to={footerLinks.allAreas.to} onClick={onNavigate} className={cn(blueLink, 'mt-4')}>
        {footerLinks.allAreas.label}
      </Link>
    </>
  )
}

/** Same content as the desktop "Pipeline" dropdown. */
function PipelineContent({ onNavigate }: SectionContentProps) {
  return (
    <>
      <div className="grid gap-6 md:grid-cols-3">
        <AreasGroup heading={pipelineHeadings.mainAreas}>
          {pipelineMainAreas.map((area) => (
            <AreasLink key={area.to} {...area} onNavigate={onNavigate} />
          ))}
        </AreasGroup>
        <AreasGroup heading={pipelineHeadings.areas}>
          {pipelineAreas.map((area) => (
            <AreasLink
              key={area.slug}
              to={area.to}
              icon={icons[area.icon]}
              label={area.title}
              short={countLabel(area.count)}
              onNavigate={onNavigate}
            />
          ))}
        </AreasGroup>
        <AreasGroup heading={pipelineHeadings.stages}>
          {stages.map((stage) => (
            <AreasLink key={stage.label} {...stage} onNavigate={onNavigate} />
          ))}
        </AreasGroup>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-8">
        {[pipelineFooterLinks.pharma, pipelineFooterLinks.cosmetic].map((link) => (
          <Link key={link.to} to={link.to} onClick={onNavigate} className={blueLink}>
            {link.label}
          </Link>
        ))}
      </div>
    </>
  )
}

/** Nav items that expand in place instead of linking straight to their page. */
const sections = [
  { path: AREAS_PATH, id: 'mobile-therapeutic-areas', Content: AreasContent },
  { path: PIPELINE_PATH, id: 'mobile-pipeline', Content: PipelineContent },
]

interface ExpandableSectionProps {
  id: string
  path: string
  label: string
  expanded: boolean
  onToggle: () => void
  children: ReactNode
}

/** Expandable nav row: a button that opens a grey card below it. */
function ExpandableSection({
  id,
  path,
  label,
  expanded,
  onToggle,
  children,
}: ExpandableSectionProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const reducedMotion = useReducedMotion()
  const { pathname } = useLocation()
  const active = pathname === path || pathname.startsWith(`${path}/`)

  // Opening this section closes the other one. If that was above, the page moves up and
  // can take this row off the screen, so bring it back into view.
  const keepRowVisible = () => {
    if (expanded) buttonRef.current?.scrollIntoView({ block: 'nearest' })
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={onToggle}
        className={cn(rowClass(active), 'w-full text-left')}
        aria-expanded={expanded}
        aria-controls={id}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.25}
          className={cn(
            'size-6 text-muted transition-transform duration-300 motion-reduce:transition-none',
            expanded && 'rotate-180',
          )}
        />
      </button>
      {/* The wrapper stays mounted so aria-controls always points at an element. */}
      <div id={id}>
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              className="overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.35, ease: EASE_OUT }}
              onAnimationComplete={keepRowVisible}
            >
              {/* The menu itself is bg-canvas, so the card uses a slightly darker grey to stand out. */}
              <div className="my-3 rounded-2xl bg-ink/[0.04] p-5">{children}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}

/** The large nav rows. Lives inside the dialog, so every section starts closed when the menu opens. */
function MainNavList({ onNavigate }: SectionContentProps) {
  const [openPath, setOpenPath] = useState<string | null>(null)
  return (
    <ul className="space-y-1">
      {mainNav.map((item, i) => {
        const section = sections.find((s) => s.path === item.to)
        return (
          <motion.li
            key={item.to}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.05 + i * 0.06 }}
          >
            {section ? (
              <ExpandableSection
                id={section.id}
                path={section.path}
                label={item.label}
                expanded={openPath === section.path}
                onToggle={() =>
                  setOpenPath((open) => (open === section.path ? null : section.path))
                }
              >
                <section.Content onNavigate={onNavigate} />
              </ExpandableSection>
            ) : (
              <NavLink
                to={item.to}
                onClick={onNavigate}
                className={({ isActive }) => rowClass(isActive)}
              >
                {item.label}
                <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="size-6 text-muted" />
              </NavLink>
            )}
          </motion.li>
        )
      })}
    </ul>
  )
}

interface MobileMenuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** Full-screen sheet menu for screens below `lg`. Focus is trapped by Radix Dialog. */
export function MobileMenu({ open, onOpenChange }: MobileMenuProps) {
  const close = () => onOpenChange(false)
  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      <RadixDialog.Portal>
        <RadixDialog.Content
          id="mobile-menu"
          data-lenis-prevent
          className="fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-canvas/95 backdrop-blur-2xl data-[state=open]:animate-overlay-in lg:hidden"
        >
          <RadixDialog.Title className="sr-only">Menu</RadixDialog.Title>
          <RadixDialog.Description className="sr-only">Site navigation</RadixDialog.Description>
          <div className="flex items-center justify-between px-6 pt-5">
            <Logo onClick={close} />
            <RadixDialog.Close
              className="inline-flex size-11 items-center justify-center rounded-full bg-white text-ink shadow-card"
              aria-label="Close menu"
            >
              <X strokeWidth={1.5} className="size-5" />
            </RadixDialog.Close>
          </div>

          <nav aria-label="Mobile" className="flex-1 px-6 pt-10">
            <MainNavList onNavigate={close} />
            <motion.ul
              className="mt-8 grid grid-cols-2 gap-x-4 gap-y-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {extraLinks.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={close}
                    className="inline-flex min-h-11 items-center text-ink-soft hover:text-ink"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </motion.ul>
          </nav>

          <motion.div
            className="px-6 pt-8 pb-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.45 }}
          >
            <Button to="/partner" arrow onClick={close} className="w-full">
              Partner With Us
            </Button>
          </motion.div>
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  )
}
