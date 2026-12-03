import { Check, ChevronDown, Globe } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { getLang, languages, setLang } from '@/lib/translate'

/**
 * Compact globe button ("EN ▾") that opens a small language menu.
 * Marked `notranslate` so the language names always show in their own script.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const menuId = useId()
  const current = getLang()

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} translate="no" className={cn('notranslate relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label="Change language"
        className="inline-flex h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-ink-soft transition-colors duration-200 hover:bg-white/70 hover:text-ink"
      >
        <Globe aria-hidden="true" strokeWidth={1.5} className="size-[1.125rem]" />
        <span className="uppercase">{current}</span>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.75}
          className={cn('size-3.5 transition-transform duration-200', open && 'rotate-180')}
        />
      </button>

      {open && (
        <ul
          id={menuId}
          className="absolute top-full right-0 mt-2 min-w-40 overflow-hidden rounded-2xl border border-line bg-white p-1 shadow-card-hover data-[open]:animate-overlay-in"
          data-open
        >
          {languages.map((lang) => {
            const active = lang.code === current
            return (
              <li key={lang.code}>
                <button
                  type="button"
                  lang={lang.code}
                  aria-current={active}
                  onClick={() => {
                    setOpen(false)
                    setLang(lang.code)
                  }}
                  className={cn(
                    'flex w-full items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-left text-sm transition-colors duration-150',
                    active ? 'font-medium text-ink' : 'text-ink-soft hover:bg-canvas hover:text-ink',
                  )}
                >
                  {lang.label}
                  {active && (
                    <Check aria-hidden="true" strokeWidth={2} className="size-4 text-brand-600" />
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
