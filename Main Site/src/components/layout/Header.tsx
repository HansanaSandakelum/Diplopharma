import { motion } from 'motion/react'
import { Menu } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router'
import { Button } from '@/components/ui/Button'
import { mainNav } from '@/data/site'
import { useScrollDirection } from '@/hooks/useScrollDirection'
import { cn } from '@/lib/cn'
import { EASE_IN_OUT } from '@/lib/motion'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'

/**
 * Transparent over the hero; after 40px it condenses into a frosted glass pill.
 * Hides while scrolling down and returns as soon as the visitor scrolls up.
 */
export function Header() {
  const { scrolled, direction } = useScrollDirection(40)
  const [menuOpen, setMenuOpen] = useState(false)
  const hidden = scrolled && direction === 'down' && !menuOpen

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      initial={false}
      animate={{ y: hidden ? '-130%' : '0%' }}
      transition={{ duration: 0.4, ease: EASE_IN_OUT }}
    >
      <div
        className={cn(
          'mx-auto w-full max-w-[1280px] px-3 transition-[padding] duration-500 ease-out-quint md:px-6',
          scrolled ? 'pt-3' : 'pt-4 md:pt-6',
        )}
      >
        <div
          className={cn(
            'flex items-center justify-between gap-4 rounded-full border transition-[background-color,border-color,box-shadow,padding] duration-500 ease-out-quint',
            scrolled
              ? 'glass py-1.5 pr-1.5 pl-4 shadow-glass'
              : 'border-transparent py-1.5 pr-1.5 pl-3 md:pl-4',
          )}
        >
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul
              className={cn(
                'flex items-center gap-1 rounded-full p-1 transition-colors duration-500',
                !scrolled && 'glass shadow-glass',
              )}
            >
              {mainNav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'inline-flex min-h-10 items-center rounded-full px-4 text-[0.9375rem] font-medium transition-colors duration-200',
                        isActive
                          ? 'bg-ink text-white'
                          : 'text-ink-soft hover:bg-white hover:text-ink',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              to="/partner"
              arrow
              size="sm"
              className="hidden rounded-full px-5 sm:inline-flex"
            >
              Partner With Us
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="glass inline-flex size-11 items-center justify-center rounded-full text-ink lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu strokeWidth={1.5} className="size-5" />
            </button>
          </div>
        </div>
      </div>
      <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />
    </motion.header>
  )
}
