import { AnimatePresence, motion } from 'motion/react'
import { CircleAlert, CircleCheck, X } from 'lucide-react'
import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react'
import { EASE_OUT } from '@/lib/motion'
import { ToastContext, type ToastInput } from './toastContext'

interface ToastItem extends ToastInput {
  id: number
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const nextId = useRef(0)

  const dismiss = useCallback((id: number) => {
    setToasts((list) => list.filter((t) => t.id !== id))
  }, [])

  const show = useCallback(
    (toast: ToastInput) => {
      const id = ++nextId.current
      setToasts((list) => [...list.slice(-2), { ...toast, id }])
      window.setTimeout(() => dismiss(id), 6000)
    },
    [dismiss],
  )

  const value = useMemo(() => show, [show])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed right-4 bottom-4 z-[120] flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-3"
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => {
            const Icon = toast.tone === 'error' ? CircleAlert : CircleCheck
            return (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, transition: { duration: 0.2 } }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="glass pointer-events-auto flex items-start gap-3 rounded-2xl p-4 shadow-glass"
              >
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className={
                    toast.tone === 'error'
                      ? 'mt-0.5 size-5 text-red-700'
                      : 'mt-0.5 size-5 text-brand-600'
                  }
                />
                <div className="flex-1">
                  <p className="font-medium text-ink">{toast.title}</p>
                  {toast.description && (
                    <p className="mt-1 text-sm text-ink-soft">{toast.description}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(toast.id)}
                  className="-m-1 inline-flex size-8 items-center justify-center rounded-full text-muted hover:bg-brand-100 hover:text-ink"
                  aria-label="Dismiss notification"
                >
                  <X strokeWidth={1.5} className="size-4" />
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}
