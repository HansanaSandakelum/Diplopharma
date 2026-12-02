import { icons, type IconName } from '@/lib/icons'
import { cn } from '@/lib/cn'

interface IconChipProps {
  icon: IconName
  active?: boolean
  size?: 'md' | 'lg'
  tone?: 'light' | 'dark'
  className?: string
}

/** 40px rounded square holding a thin line icon. */
export function IconChip({ icon, active, size = 'md', tone = 'light', className }: IconChipProps) {
  const Icon = icons[icon]
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-xl transition-colors duration-300',
        size === 'md' ? 'size-10' : 'size-12',
        active
          ? 'bg-ink text-white'
          : tone === 'dark'
            ? 'bg-white/10 text-brand-200'
            : 'bg-brand-100 text-brand-600',
        className,
      )}
    >
      <Icon strokeWidth={1.5} className={size === 'md' ? 'size-5' : 'size-6'} />
    </span>
  )
}
