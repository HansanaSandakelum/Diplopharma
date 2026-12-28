import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Menu } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { Button } from '@/components/ui/Button'
import { mainNav } from '@/data/site'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useScrollDirection } from '@/hooks/useScrollDirection'
import { cn } from '@/lib/cn'
import { EASE_IN_OUT, EASE_OUT } from '@/lib/motion'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'
import { PipelineMenu } from './PipelineMenu'
import { TherapeuticAreasMenu } from './TherapeuticAreasMenu'

type DropdownName = 'areas' | 'pipeline'

/** Nav items that open a dropdown instead of linking straight to their page. */
const dropdowns = [
  {
    name: 'areas',
    path: '/therapeutic-areas',
    menuId: 'therapeutic-areas-menu',
    Panel: TherapeuticAreasMenu,
  },
  { name: 'pipeline', path: '/pipeline', menuId: 'pipeline-menu', Panel: PipelineMenu },
] as const

const navItemClass = (active: boolean) =>
  cn(
    'inline-flex min-h-10 items-center rounded-full px-4 lg:px-3 xl:px-4 text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-200',
    active ? 'bg-ink text-white' : 'text-ink-soft hover:bg-white hover:text-ink',
  )

/**
 * Transparent over the hero; after 40px it condenses into a frosted glass pill.
 * Hides while scrolling down and returns as soon as the visitor scrolls up.
 */
export function Header() {
  const { scrolled, direction } = useScrollDirection(40)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<DropdownName | null>(null)
  const dropdownButtons = useRef<Partial<Record<DropdownName, HTMLButtonElement | null>>>({})
  const reducedMotion = useReducedMotion()
  const { pathname } = useLocation()
  const hidden = scrolled && direction === 'down' && !menuOpen && !openMenu

  // Close the open dropdown when the route changes (adjusting state during render, not in an effect).
  const [lastPathname, setLastPathname] = useState(pathname)
  if (pathname !== lastPathname) {
    setLastPathname(pathname)
    setOpenMenu(null)
  }

  // Escape closes the open dropdown and returns focus to its button.
  useEffect(() => {
    if (!openMenu) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpenMenu(null)
      dropdownButtons.current[openMenu]?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [openMenu])

  const closeDropdown = () => setOpenMenu(null)

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        onMouseLeave={closeDropdown}
        initial={false}
        animate={{ y: hidden ? '-130%' : '0%' }}
        transition={{ duration: 0.4, ease: EASE_IN_OUT }}
      >
        <div
          className={cn(
            'mx-auto w-full max-w-site px-3 transition-[padding] duration-500 ease-out-quint md:px-6',
            scrolled ? 'pt-3' : 'pt-4 md:pt-6',
          )}
        >
          <div
            className={cn(
              // On desktop a 3-column grid keeps the nav exactly centred, whatever sits on either side.
              'flex items-center justify-between gap-4 rounded-full border transition-[background-color,border-color,box-shadow,padding] duration-500 ease-out-quint lg:grid lg:grid-cols-[1fr_auto_1fr]',
              scrolled
                ? 'glass py-1.5 pr-1.5 pl-4 shadow-glass'
                : 'border-transparent py-1.5 pr-1.5 pl-3 md:pl-4',
            )}
          >
            <Logo className="justify-self-start" />

            <nav aria-label="Main" className="hidden lg:block">
              <ul
                className={cn(
                  'flex items-center gap-1 rounded-full p-1 transition-colors duration-500',
                  !scrolled && 'glass shadow-glass',
                )}
              >
                {mainNav.map((item) => {
                  const dropdown = dropdowns.find((d) => d.path === item.to)
                  if (!dropdown) {
                    return (
                      <li key={item.to}>
                        <NavLink to={item.to} className={({ isActive }) => navItemClass(isActive)}>
                          {item.label}
                        </NavLink>
                      </li>
                    )
                  }
                  const { name, path, menuId } = dropdown
                  return (
                    <li key={item.to} onMouseEnter={() => setOpenMenu(name)}>
                      <button
                        ref={(node) => {
                          dropdownButtons.current[name] = node
                        }}
                        type="button"
                        onClick={() => setOpenMenu(name)}
                        className={cn(navItemClass(pathname.startsWith(path)), 'gap-1.5')}
                        aria-expanded={openMenu === name}
                        aria-controls={menuId}
                      >
                        {item.label}
                        <ChevronDown
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className={cn(
                            'size-4 transition-transform duration-200',
                            openMenu === name && 'rotate-180',
                          )}
                        />
                      </button>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-1 justify-self-end">
              <LanguageSwitcher />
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
        <AnimatePresence>
          {dropdowns.map(
            ({ name, menuId, Panel }) =>
              openMenu === name && (
                <motion.div
                  key={name}
                  id={menuId}
                  className="absolute top-full right-0 left-0 hidden lg:block"
                  initial={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
                  transition={{ duration: reducedMotion ? 0 : 0.2, ease: EASE_OUT }}
                >
                  <Panel onNavigate={closeDropdown} />
                </motion.div>
              ),
          )}
        </AnimatePresence>
        <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />
      </motion.header>
      {/* Sits outside the header: its transform would otherwise trap a fixed overlay inside it. */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            aria-hidden="true"
            className="fixed inset-0 z-40 hidden bg-ink/20 lg:block"
            onClick={closeDropdown}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
          />
        )}
      </AnimatePresence>
    </>
  )
}
