import { FlaskConical, ListChecks, Stethoscope } from 'lucide-react'
import { Link } from 'react-router'
import { Logo } from '@/components/layout/Logo'
import { therapeuticAreas } from '@/data/therapeuticAreas'
import { icons } from '@/lib/icons'

interface TherapeuticAreasMenuProps {
  /** Called when any link in the menu is clicked, so the header can close it. */
  onNavigate?: () => void
}

const learnMore = [
  { label: 'Our science', to: '/science', icon: FlaskConical },
  { label: 'Pipeline', to: '/pipeline', icon: ListChecks },
  { label: 'Healthcare professionals', to: '/hcp', icon: Stethoscope },
]

// Split the areas evenly over two columns (the first gets the extra one if odd).
const half = Math.ceil(therapeuticAreas.length / 2)
const areaColumns = [therapeuticAreas.slice(0, half), therapeuticAreas.slice(half)]

const blueLink = 'text-[14px] font-medium text-[#2563eb] hover:underline underline-offset-4'
const columnHeading = 'mb-4 text-[13px] font-normal text-muted'

/** Desktop mega-menu panel for the "Therapeutic Areas" nav item. */
export function TherapeuticAreasMenu({ onNavigate }: TherapeuticAreasMenuProps) {
  return (
    <div className="w-full border-b border-line bg-surface">
      <div className="mx-auto w-full max-w-site px-gutter py-8 md:px-gutter-md">
        <div className="grid grid-cols-[280px_repeat(3,minmax(0,1fr))] gap-[44px]">
          {/* Feature card */}
          <div className="flex flex-col gap-4 rounded-2xl bg-canvas p-6">
            <Logo onClick={onNavigate} className="min-h-0 [&_img]:h-8" />
            <p className="text-[13px] leading-snug text-muted">
              Dermatology-led care, made in Mawanella, Sri Lanka.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/therapeutic-areas"
                onClick={onNavigate}
                className="inline-flex items-center rounded-full bg-[#2563eb] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#1d4ed8]"
              >
                Explore all areas
              </Link>
              <Link to="/pipeline" onClick={onNavigate} className={blueLink}>
                View pipeline →
              </Link>
            </div>
            <img
              src="/images/about-lab.webp"
              alt=""
              loading="lazy"
              className="mt-auto aspect-[16/10] w-full rounded-xl object-cover"
            />
          </div>

          {/* Areas, two columns (same gap as the outer grid, so all three columns match) */}
          <div className="col-span-2 min-w-0">
            <p className={columnHeading}>Our therapeutic areas</p>
            <div className="grid grid-cols-2 gap-x-[44px]">
              {areaColumns.map((column, i) => (
                <ul key={i} className="flex flex-col gap-1">
                  {column.map((area) => {
                    const Icon = icons[area.icon]
                    return (
                      <li key={area.slug}>
                        <Link
                          to={`/therapeutic-areas/${area.slug}`}
                          onClick={onNavigate}
                          className="group flex gap-3 rounded-lg px-2 py-2.5 -mx-2"
                        >
                          <Icon
                            size={18}
                            strokeWidth={1.5}
                            className="mt-0.5 shrink-0 text-muted"
                            aria-hidden="true"
                          />
                          <span className="flex flex-col">
                            <span className="text-[15px] font-normal text-ink transition-colors group-hover:text-[#2563eb]">
                              {area.title}
                            </span>
                            <span className="mt-0.5 text-[12.5px] leading-snug text-muted">
                              {area.short}
                            </span>
                          </span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              ))}
            </div>
          </div>

          {/* Learn more */}
          <div className="min-w-0">
            <p className={columnHeading}>Learn more</p>
            <ul className="flex flex-col gap-1">
              {learnMore.map(({ label, to, icon: Icon }) => (
                <li key={to}>
                  <Link
                    to={to}
                    onClick={onNavigate}
                    className="group flex gap-3 rounded-lg px-2 py-2.5 -mx-2"
                  >
                    <Icon
                      size={18}
                      strokeWidth={1.5}
                      className="mt-0.5 shrink-0 text-muted"
                      aria-hidden="true"
                    />
                    <span className="text-[15px] font-normal text-ink transition-colors group-hover:text-[#2563eb]">
                      {label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-8 flex gap-8 border-t border-line pt-5">
          <Link to="/therapeutic-areas" onClick={onNavigate} className={blueLink}>
            All therapeutic areas ›
          </Link>
          <Link to="/pipeline" onClick={onNavigate} className={blueLink}>
            Pipeline ›
          </Link>
        </div>
      </div>
    </div>
  )
}
