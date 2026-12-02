import * as RadixDialog from '@radix-ui/react-dialog'
import { motion } from 'motion/react'
import { ArrowUpRight, X } from 'lucide-react'
import { NavLink } from 'react-router'
import { Button } from '@/components/ui/Button'
import { mainNav } from '@/data/site'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'
import { Logo } from './Logo'

const extraLinks = [
  { label: 'Responsibility', to: '/responsibility' },
  { label: 'News & Insights', to: '/news' },
  { label: 'Patient Stories', to: '/patients' },
  { label: 'Contact', to: '/contact' },
]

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
            <ul className="space-y-1">
              {mainNav.map((item, i) => (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.05 + i * 0.06 }}
                >
                  <NavLink
                    to={item.to}
                    onClick={close}
                    className={({ isActive }) =>
                      cn(
                        'flex min-h-14 items-center justify-between border-b border-line font-display text-[1.75rem] font-medium tracking-[-0.02em]',
                        isActive ? 'text-brand-600' : 'text-ink',
                      )
                    }
                  >
                    {item.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.25}
                      className="size-6 text-muted"
                    />
                  </NavLink>
                </motion.li>
              ))}
            </ul>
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
