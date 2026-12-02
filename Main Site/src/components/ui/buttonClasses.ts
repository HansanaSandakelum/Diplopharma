import { cn } from '@/lib/cn'

export type Variant = 'primary' | 'secondary' | 'light' | 'ghost'
export type Size = 'md' | 'sm'

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-white hover:bg-night-2 shadow-[0_1px_2px_rgb(13_27_42/0.2)]',
  secondary: 'bg-white text-ink border border-line hover:border-brand-300 hover:bg-brand-50',
  light: 'bg-white text-ink hover:bg-brand-50',
  ghost: 'text-ink hover:bg-brand-50',
}

const sizes: Record<Size, string> = {
  md: 'min-h-12 px-5 text-[0.9375rem]',
  sm: 'min-h-11 px-4 text-sm',
}

export function buttonClasses(variant: Variant = 'primary', size: Size = 'md', className?: string) {
  return cn(
    'group/btn inline-flex items-center justify-center gap-2.5 rounded-[10px] font-medium whitespace-nowrap',
    'transition-[background-color,border-color,color,transform] duration-200 ease-out-quint active:scale-[0.98]',
    'disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
    className,
  )
}
