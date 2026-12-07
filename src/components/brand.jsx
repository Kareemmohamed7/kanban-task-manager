import { cn } from '@/lib/utils'

export function LogoMark({ className }) {
  return (
    <span
      className={cn(
        'inline-flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm',
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" fill="none" className="size-5">
        <rect x="3.5" y="5" width="4" height="14" rx="2" fill="currentColor" />
        <rect x="10" y="5" width="4" height="9.5" rx="2" fill="currentColor" fillOpacity="0.75" />
        <rect x="16.5" y="5" width="4" height="6" rx="2" fill="currentColor" fillOpacity="0.55" />
      </svg>
    </span>
  )
}

export function Brand({ compact = false, className }) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <LogoMark className={compact ? 'size-8 rounded-[10px]' : ''} />
      <div className="leading-tight">
        <p className={cn('font-extrabold tracking-tight', compact ? 'text-[15px]' : 'text-base')}>تدفّق</p>
        {!compact && <p className="text-[11px] font-medium text-muted-foreground">مساحة عمل لإدارة المهام</p>}
      </div>
    </div>
  )
}
