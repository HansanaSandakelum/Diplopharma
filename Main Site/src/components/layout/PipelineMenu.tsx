import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router'
import { Logo } from '@/components/layout/Logo'
import { plannedLabel } from '@/data/areasMenu'
import {
  countLabel,
  featureCard,
  footerLinks,
  headings,
  pipelineAreas,
  pipelineMainAreas,
  stages,
} from '@/data/pipelineMenu'
import { icons } from '@/lib/icons'

interface PipelineMenuProps {
  /** Called when any link in the menu is clicked, so the header can close it. */
  onNavigate?: () => void
}

const blueLink = 'text-[14px] font-medium text-[#2563eb] hover:underline underline-offset-4'
const columnHeading = 'mb-4 text-[13px] font-normal text-muted'

interface MenuItemProps {
  to: string
  icon: LucideIcon
  title: string
  line: string
  /** Small blue label after the title */
  badge?: string
  onNavigate?: () => void
}

function MenuItem({ to, icon: Icon, title, line, badge, onNavigate }: MenuItemProps) {
  return (
    <li>
      <Link to={to} onClick={onNavigate} className="group flex gap-3 rounded-lg px-2 py-2.5 -mx-2">
        <Icon
          size={18}
          strokeWidth={1.5}
          className="mt-0.5 shrink-0 text-muted"
          aria-hidden="true"
        />
        <span className="flex flex-col">
          <span className="flex items-baseline gap-2">
            <span className="text-[15px] font-normal text-ink transition-colors group-hover:text-[#2563eb]">
              {title}
            </span>
            {badge && <span className="text-[11px] font-medium text-[#2563eb]">{badge}</span>}
          </span>
          <span className="mt-0.5 text-[12.5px] leading-snug text-muted">{line}</span>
        </span>
      </Link>
    </li>
  )
}

/** Desktop mega-menu panel for the "Pipeline" nav item. Matches TherapeuticAreasMenu. */
export function PipelineMenu({ onNavigate }: PipelineMenuProps) {
  return (
    <div className="w-full border-b border-line bg-surface">
      <div className="mx-auto w-full max-w-site px-gutter py-8 md:px-gutter-md">
        <div className="grid grid-cols-[280px_repeat(3,minmax(0,1fr))] gap-[44px]">
          {/* Feature card */}
          <div className="flex flex-col gap-4 rounded-2xl bg-canvas p-6">
            <Logo onClick={onNavigate} className="min-h-0 [&_img]:h-8" />
            <p className="text-[13px] leading-snug text-muted">{featureCard.text}</p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to={featureCard.button.to}
                onClick={onNavigate}
                className="inline-flex items-center rounded-full bg-[#2563eb] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#1d4ed8]"
              >
                {featureCard.button.label}
              </Link>
              <Link to={featureCard.link.to} onClick={onNavigate} className={blueLink}>
                {featureCard.link.label}
              </Link>
            </div>
            <img
              src="/images/about-lab.webp"
              alt=""
              loading="lazy"
              className="mt-auto aspect-[16/10] w-full rounded-xl object-cover"
            />
          </div>

          {/* Main areas */}
          <div className="min-w-0">
            <p className={columnHeading}>{headings.mainAreas}</p>
            <ul className="flex flex-col gap-1">
              {pipelineMainAreas.map(({ label, to, icon, short, planned }) => (
                <MenuItem
                  key={to}
                  to={to}
                  icon={icon}
                  title={label}
                  line={short}
                  badge={planned ? plannedLabel : undefined}
                  onNavigate={onNavigate}
                />
              ))}
            </ul>
          </div>

          {/* Pharmaceutical areas */}
          <div className="min-w-0">
            <p className={columnHeading}>{headings.areas}</p>
            <ul className="flex flex-col gap-1">
              {pipelineAreas.map(({ slug, title, icon, to, count }) => (
                <MenuItem
                  key={slug}
                  to={to}
                  icon={icons[icon]}
                  title={title}
                  line={countLabel(count)}
                  onNavigate={onNavigate}
                />
              ))}
            </ul>
          </div>

          {/* Stages */}
          <div className="min-w-0">
            <p className={columnHeading}>{headings.stages}</p>
            <ul className="flex flex-col gap-1">
              {stages.map(({ label, to, icon, short }) => (
                <MenuItem
                  key={label}
                  to={to}
                  icon={icon}
                  title={label}
                  line={short}
                  onNavigate={onNavigate}
                />
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-8 flex gap-8 border-t border-line pt-5">
          <Link to={footerLinks.pharma.to} onClick={onNavigate} className={blueLink}>
            {footerLinks.pharma.label}
          </Link>
          <Link to={footerLinks.cosmetic.to} onClick={onNavigate} className={blueLink}>
            {footerLinks.cosmetic.label}
          </Link>
        </div>
      </div>
    </div>
  )
}
