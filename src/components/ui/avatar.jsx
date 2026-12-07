import { AVATAR_TONES } from '@/lib/data'
import { cn, initials } from '@/lib/utils'

const SIZES = {
  xs: 'size-6 text-[10px]',
  sm: 'size-7 text-[11px]',
  md: 'size-9 text-xs',
  lg: 'size-11 text-sm',
}

export function Avatar({ name, tone = 'indigo', size = 'md', className, ring = false }) {
  return (
    <span
      title={name}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-bold tracking-tight select-none',
        SIZES[size] ?? SIZES.md,
        AVATAR_TONES[tone] ?? AVATAR_TONES.indigo,
        ring && 'ring-2 ring-card',
        className,
      )}
    >
      {initials(name)}
    </span>
  )
}

export function AvatarGroup({ members, max = 4, size = 'sm' }) {
  const shown = members.slice(0, max)
  const rest = members.length - shown.length
  return (
    <div className="flex items-center">
      {shown.map((m) => (
        <Avatar key={m.id} name={m.name} tone={m.tone} size={size} ring className="-ms-2 first:ms-0" />
      ))}
      {rest > 0 && (
        <span
          className={cn(
            '-ms-2 inline-flex items-center justify-center rounded-full bg-muted font-bold text-muted-foreground ring-2 ring-card',
            SIZES[size] ?? SIZES.sm,
          )}
        >
          +{rest}
        </span>
      )}
    </div>
  )
}
