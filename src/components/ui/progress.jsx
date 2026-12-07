import { cn } from '@/lib/utils'

export function Progress({ value = 0, className, indicatorClassName, barClassName }) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)))
  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn('h-1.5 w-full overflow-hidden rounded-full bg-muted', className)}
    >
      <div
        className={cn('h-full rounded-full bg-primary transition-[width] duration-500 ease-out', indicatorClassName, barClassName)}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}

export function Separator({ className, orientation = 'horizontal' }) {
  return (
    <div
      role="separator"
      className={cn(
        'shrink-0 bg-border',
        orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
        className,
      )}
    />
  )
}
