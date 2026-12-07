import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRightLeft, CalendarDays, ListChecks, MessageSquare, Pencil, Trash2 } from 'lucide-react'
import { Avatar } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { DUE_TONES, PRIORITY_MAP, STATUSES, dueMeta } from '@/lib/data'
import { cn } from '@/lib/utils'

export function TaskCard({ task, member, onOpen, onMove, onDelete }) {
  const [dragging, setDragging] = useState(false)
  const priority = PRIORITY_MAP[task.priority] ?? PRIORITY_MAP.medium
  const due = dueMeta(task)
  const doneSubtasks = task.subtasks.filter((s) => s.done).length
  const hasSubtasks = task.subtasks.length > 0
  const comments = task.comments.length

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData('text/plain', task.id)
        event.dataTransfer.effectAllowed = 'move'
        setDragging(true)
      }}
      onDragEnd={() => setDragging(false)}
      onClick={() => onOpen(task)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onOpen(task)
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`مهمة: ${task.title}`}
      className={cn(
        'group relative cursor-pointer rounded-xl border border-border bg-card p-3 text-start shadow-xs transition-all outline-none',
        'hover:-translate-y-0.5 hover:border-ring/50 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring',
        dragging && 'rotate-1 opacity-50 shadow-lg',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-h-5 flex-wrap items-center gap-1">
          {task.labels.slice(0, 2).map((label) => (
            <Badge key={label} variant="secondary" className="font-medium">
              {label}
            </Badge>
          ))}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              onClick={(event) => event.stopPropagation()}
              className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-opacity hover:bg-accent hover:text-foreground focus-visible:opacity-100 nav:opacity-0 nav:group-hover:opacity-100"
              aria-label="خيارات المهمة"
            >
              <span className="text-base leading-none">⋯</span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="min-w-44" onClick={(event) => event.stopPropagation()}>
            <DropdownMenuItem onSelect={() => onOpen(task)}>
              <Pencil />
              تعديل المهمة
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <ArrowRightLeft />
                نقل إلى
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                {STATUSES.filter((status) => status.id !== task.status).map((status) => (
                  <DropdownMenuItem key={status.id} onSelect={() => onMove(task.id, status.id)}>
                    {status.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onSelect={() => onDelete(task)}>
              <Trash2 />
              حذف
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <h4 className="mt-1.5 text-[13.5px] leading-6 font-bold text-card-foreground">{task.title}</h4>
      {task.description && (
        <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-5 text-muted-foreground">{task.description}</p>
      )}

      {hasSubtasks && (
        <div className="mt-2.5">
          <div className="mb-1 flex items-center justify-between text-[10px] font-semibold text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <ListChecks className="size-3" />
              {doneSubtasks}/{task.subtasks.length}
            </span>
            <span className="tabular-nums">{Math.round((doneSubtasks / task.subtasks.length) * 100)}%</span>
          </div>
          <Progress
            value={(doneSubtasks / task.subtasks.length) * 100}
            className="h-1"
            indicatorClassName={doneSubtasks === task.subtasks.length ? 'bg-emerald-500' : 'bg-primary/70'}
          />
        </div>
      )}

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <span
          className={cn(
            'inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold ring-1 ring-inset',
            priority.className,
          )}
        >
          {priority.label}
        </span>
        {due && (
          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ring-1 ring-inset',
              DUE_TONES[due.tone],
            )}
          >
            <CalendarDays className="size-3" />
            {due.label}
          </span>
        )}
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-border/70 pt-2">
        <div className="flex items-center gap-2 text-[10px] font-semibold text-muted-foreground">
          {comments > 0 && (
            <span className="inline-flex items-center gap-1">
              <MessageSquare className="size-3" />
              {comments}
            </span>
          )}
          {hasSubtasks && (
            <span className="inline-flex items-center gap-1">
              <ListChecks className="size-3" />
              {task.subtasks.length}
            </span>
          )}
        </div>
        {member && <Avatar name={member.name} tone={member.tone} size="xs" />}
      </div>
    </motion.article>
  )
}
