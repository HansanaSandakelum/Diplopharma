import { NavLink } from 'react-router'
import { Container } from '@/components/layout/Container'
import { cn } from '@/lib/cn'

const links = [
  { label: 'Pharmaceutical', to: '/pipeline' },
  { label: 'Cosmetic', to: '/pipeline/cosmetic' },
]

/** Pill switch between the two pipeline pages. Sits between the hero and the first section. */
export function PipelineSwitch() {
  return (
    <div className="bg-surface pt-10 md:pt-12">
      <Container>
        <nav aria-label="Pipeline type">
          <ul className="inline-flex gap-1 rounded-full border border-line bg-white p-1">
            {links.map(({ label, to }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end
                  className={({ isActive }) =>
                    cn(
                      'inline-flex min-h-11 items-center rounded-full px-5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-ink text-white'
                        : 'text-ink-soft hover:bg-brand-50 hover:text-ink',
                    )
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </div>
  )
}
