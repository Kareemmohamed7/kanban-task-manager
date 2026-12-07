import { useMemo } from 'react'
import {
  ArrowRightLeft,
  CheckCircle2,
  History,
  ListChecks,
  MessageSquare,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react'
import { Avatar } from '@/components/ui/avatar'
import { describeActivity, formatClock, formatDate, toISO } from '@/lib/data'
import { cn } from '@/lib/utils'

const ICONS = {
  move: ArrowRightLeft,
  complete: CheckCircle2,
  create: Plus,
  comment: MessageSquare,
  subtask: ListChecks,
  update: Pencil,
  delete: Trash2,
}

const TONES = {
  move: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300',
  complete: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300',
  create: 'bg-sky-500/10 text-sky-600 dark:text-sky-300',
  comment: 'bg-violet-500/10 text-violet-600 dark:text-violet-300',
  subtask: 'bg-amber-500/10 text-amber-600 dark:text-amber-300',
  update: 'bg-slate-500/10 text-slate-600 dark:text-slate-300',
  delete: 'bg-rose-500/10 text-rose-600 dark:text-rose-300',
}

export function ActivityView({ activity, membersById }) {
  const groups = useMemo(() => {
    const map = new Map()
    activity.forEach((entry) => {
      const day = toISO(new Date(entry.at))
      if (!map.has(day)) map.set(day, [])
      map.get(day).push(entry)
    })
    return [...map.entries()].sort((a, b) => (a[0] < b[0] ? 1 : -1))
  }, [activity])

  const today = toISO(new Date())
  const yesterday = toISO(new Date(Date.now() - 86400000))

  if (!activity.length) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 px-6 py-24 text-center">
        <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
          <History className="size-6" />
        </span>
        <div>
          <p className="text-sm font-bold">مفيش نشاط لسه</p>
          <p className="mt-1 text-xs text-muted-foreground">أي حركة على المهام هتظهر هنا بالترتيب.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-5 nav:px-6 nav:py-6">
      <div className="mb-4 flex items-center gap-2">
        <h2 className="text-[13px] font-bold">سجل النشاط</h2>
        <span className="rounded-md bg-muted px-1.5 text-[10px] font-bold text-muted-foreground tabular-nums">
          {activity.length}
        </span>
      </div>

      <div className="space-y-6">
        {groups.map(([day, entries]) => (
          <section key={day}>
            <h3 className="mb-2 text-[11px] font-bold text-muted-foreground">
              {day === today ? 'النهاردة' : day === yesterday ? 'امبارح' : formatDate(day)}
            </h3>
            <ul className="space-y-1">
              {entries.map((entry) => {
                const member = membersById[entry.memberId]
                const Icon = ICONS[entry.kind] ?? History
                return (
                  <li
                    key={entry.id}
                    className="flex items-start gap-3 rounded-xl border border-transparent px-2 py-2.5 transition-colors hover:border-border hover:bg-card"
                  >
                    <span
                      className={cn(
                        'mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg',
                        TONES[entry.kind] ?? TONES.update,
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] leading-6">
                        <span className="font-bold">{member?.name ?? 'عضو فريق'}</span>{' '}
                        <span className="text-muted-foreground">{describeActivity(entry)}</span>
                      </p>
                      <p className="text-[10px] whitespace-nowrap text-muted-foreground">
                        {formatClock(entry.at)}
                      </p>
                    </div>
                    {member && <Avatar name={member.name} tone={member.tone} size="xs" />}
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
