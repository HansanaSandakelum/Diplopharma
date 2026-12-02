import { createContext, useContext } from 'react'

export interface ToastInput {
  title: string
  description?: string
  tone?: 'success' | 'error'
}

export const ToastContext = createContext<(toast: ToastInput) => void>(() => {})

/** Show a toast: `const toast = useToast(); toast({ title: 'Saved' })` */
export function useToast() {
  return useContext(ToastContext)
}
