import { motion } from 'motion/react'
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  CircleDashed,
  ListChecks,
  TrendingUp,
} from 'lucide-react'
import { Avatar } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  DUE_TONES,
  STATUSES,
  STATUS_TONES,
  dueMeta,
  formatDate,
  memberWorkload,
  weeklyCompletion,
} from '@/lib/data'
import { cn } from '@/lib/utils'

function StatCard({ icon: Icon, label, value, hint, tone = 'text-primary bg-primary/10' }) {
  return (
    <div className="rounded-xl border border-border bg-card p-3.5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold text-muted-foreground">{label}</p>
          <p className="mt-1 text-2xl font-extrabold tracking-tight tabular-nums">{value}</p>
        </div>
        <span className={cn('inline-flex size-8 items-center justify-center rounded-lg', tone)}>
          <Icon className="size-4" />
        </span>
      </div>
      <p className="mt-2 text-[10.5px] leading-5 text-muted-foreground">{hint}</p>
    </div>
  )
}

function ProgressRing({ value }) {
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - value / 100)

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="132" height="132" viewBox="0 0 132 132" className="-rotate-90">
        <circle cx="66" cy="66" r={radius} className="stroke-muted" strokeWidth="11" fill="none" />
        <motion.circle
          cx="66"
          cy="66"
          r={radius}
          strokeWidth="11"
          fill="none"
          strokeLinecap="round"
          className="stroke-primary"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-2xl font-extrabold tabular-nums">{value}%</span>
        <span className="text-[10px] font-semibold text-muted-foreground">مكتمل</span>
      </div>
    </div>
  )
}

export function OverviewView({ state, tasks, stats, membersById, onOpenTask }) {
  const week = weeklyCompletion(tasks)
  const weekMax = Math.max(1, ...week.map((d) => d.count))
  const weekTotal = week.reduce((sum, day) => sum + day.count, 0)
  const workload = memberWorkload(state, tasks)
  const upcoming = tasks
    .filter((task) => task.status !== 'done' && task.due)
    .sort((a, b) => (a.due < b.due ? -1 : 1))
    .slice(0, 5)

  return (
    <div className="space-y-4 px-4 py-4 nav:px-6 nav:py-6">
      <div className="grid grid-cols-2 gap-3 nav:grid-cols-4">
        <StatCard
          icon={ListChecks}
          label="إجمالي المهام"
          value={stats.total}
          hint={`${stats.active} لسه شغال عليها`}
        />
        <StatCard
          icon={CheckCircle2}
          label="مهام مكتملة"
          value={stats.done}
          hint={`${stats.progress}% من المشروع`}
          tone="text-emerald-600 bg-emerald-500/10"
        />
        <StatCard
          icon={AlertTriangle}
          label="متأخرة"
          value={stats.overdue}
          hint={stats.overdue ? 'محتاجة متابعة النهاردة' : 'مفيش مهام متأخرة'}
          tone={stats.overdue ? 'text-rose-600 bg-rose-500/10' : 'text-slate-500 bg-slate-500/10'}
        />
        <StatCard
          icon={TrendingUp}
          label="خلصت آخر ٧ أيام"
          value={weekTotal}
          hint={weekTotal ? `بمتوسط ${(weekTotal / 7).toFixed(1)} مهمة في اليوم` : 'لسه مفيش إنجاز مسجّل'}
          tone="text-sky-600 bg-sky-500/10"
        />
      </div>

      <div className="grid gap-4 nav:grid-cols-3">
        {/* إنجاز الأسبوع */}
        <div className="rounded-xl border border-border bg-card p-4 nav:col-span-2">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-[13px] font-bold">إنجاز آخر ٧ أيام</h2>
              <p className="text-[11px] text-muted-foreground">عدد المهام اللي اتقفلت في كل يوم</p>
            </div>
            <Badge variant="secondary">{weekTotal} مهمة</Badge>
          </div>

          <div className="mt-4 flex h-36 items-stretch gap-2">
            {week.map((day) => (
              <div key={day.iso} className="flex flex-1 flex-col items-center justify-end gap-1.5">
                <span className="text-[10px] font-bold text-muted-foreground tabular-nums">{day.count}</span>
                <div className="flex w-full flex-1 items-end justify-center">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.max((day.count / weekMax) * 100, 3)}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className={cn(
                      'w-8 rounded-t-md nav:w-9',
                      day.count > 0 ? 'bg-primary/85' : 'bg-muted',
                    )}
                  />
                </div>
                <span className="text-[10px] font-medium text-muted-foreground">{day.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* نسبة التقدم */}
        <div className="flex flex-col items-center rounded-xl border border-border bg-card p-4">
          <h2 className="self-start text-[13px] font-bold">تقدم المشروع</h2>
          <div className="mt-2">
            <ProgressRing value={stats.progress} />
          </div>
          <div className="mt-4 w-full space-y-2">
            {STATUSES.map((status) => {
              const count = stats.byStatus[status.id] ?? 0
              const percent = stats.total ? (count / stats.total) * 100 : 0
              return (
                <div key={status.id}>
                  <div className="mb-1 flex items-center justify-between text-[10.5px] font-semibold">
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <span className={cn('size-1.5 rounded-full', STATUS_TONES[status.id].dot)} />
                      {status.label}
                    </span>
                    <span className="tabular-nums">{count}</span>
                  </div>
                  <Progress
                    value={percent}
                    className="h-1"
                    indicatorClassName={STATUS_TONES[status.id].bar}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="grid gap-4 nav:grid-cols-2">
        {/* توزيع الشغل */}
        <div className="rounded-xl border border-border bg-card p-4">
          <h2 className="text-[13px] font-bold">توزيع الشغل على الفريق</h2>
          <p className="text-[11px] text-muted-foreground">المهام النشطة لكل عضو في المشروع</p>
          <ul className="mt-3 space-y-3">
            {workload.length === 0 && (
              <li className="rounded-lg bg-muted/60 px-3 py-3 text-[11.5px] text-muted-foreground">
                مفيش مهام مسندة لحد لسه.
              </li>
            )}
            {workload.map((row) => (
              <li key={row.member.id} className="flex items-center gap-3">
                <Avatar name={row.member.name} tone={row.member.tone} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-[12px] font-semibold">{row.member.name}</p>
                    <span className="shrink-0 text-[10.5px] font-semibold text-muted-foreground tabular-nums">
                      {row.done}/{row.total}
                    </span>
                  </div>
                  <Progress value={row.percent} className="mt-1.5 h-1.5" />
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* أقرب المواعيد */}
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[13px] font-bold">أقرب المواعيد</h2>
              <p className="text-[11px] text-muted-foreground">المهام اللي محتاجة تسليم قريب</p>
            </div>
            <CalendarDays className="size-4 text-muted-foreground" />
          </div>

          <ul className="mt-3 divide-y divide-border/70">
            {upcoming.length === 0 && (
              <li className="py-3 text-[11.5px] text-muted-foreground">مفيش مواعيد قريبة.</li>
            )}
            {upcoming.map((task) => {
              const due = dueMeta(task)
              const member = membersById[task.assigneeId]
              return (
                <li key={task.id}>
                  <button
                    type="button"
                    onClick={() => onOpenTask(task)}
                    className="flex w-full items-center gap-3 py-2.5 text-start transition-colors hover:bg-muted/40"
                  >
                    <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                      <CircleDashed className="size-3.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-semibold">{task.title}</p>
                      <p className="truncate text-[10px] whitespace-nowrap text-muted-foreground">
                        {member?.name ?? 'بدون مسؤول'} · {formatDate(task.due)}
                      </p>
                    </div>
                    {due && (
                      <span
                        className={cn(
                          'shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold ring-1 ring-inset',
                          DUE_TONES[due.tone],
                        )}
                      >
                        {due.label}
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </div>
  )
}
