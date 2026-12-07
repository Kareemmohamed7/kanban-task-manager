import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { SearchX } from 'lucide-react'
import { BoardColumn } from '@/components/board-column'
import { Button } from '@/components/ui/button'
import { STATUSES, STATUS_TONES } from '@/lib/data'
import { cn } from '@/lib/utils'

export function BoardView({
  tasks,
  membersById,
  onOpenTask,
  onAddTask,
  onMoveTask,
  onDeleteTask,
  emptyReason,
}) {
  const [mobileStatus, setMobileStatus] = useState('todo')
  const byStatus = (statusId) => tasks.filter((task) => task.status === statusId)
  const activeStatus = STATUSES.find((s) => s.id === mobileStatus) ?? STATUSES[0]

  if (tasks.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-20 text-center">
        <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
          <SearchX className="size-6" />
        </span>
        <div>
          <p className="text-sm font-bold">مفيش مهام مطابقة</p>
          <p className="mt-1 text-xs text-muted-foreground">{emptyReason ?? 'جرّب تغيير البحث أو الفلتر.'}</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => onAddTask('todo')}>
          إضافة مهمة جديدة
        </Button>
      </div>
    )
  }

  return (
    <>
      {/* موبايل: عمود واحد + مبدّل أعمدة */}
      <div className="mx-auto w-full max-w-2xl nav:hidden">
        <div className="px-4 pt-4">
          <div
            role="tablist"
            aria-label="مراحل المهام"
            className="grid grid-cols-4 gap-1 rounded-xl bg-muted p-1"
          >
            {STATUSES.map((status) => {
              const count = byStatus(status.id).length
              const active = status.id === activeStatus.id
              return (
                <button
                  key={status.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobileStatus(status.id)}
                  className={cn(
                    'flex flex-col items-center gap-0.5 rounded-lg px-1 py-1.5 text-[11px] font-bold transition-all',
                    active ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground',
                  )}
                >
                  <span className="flex items-center gap-1">
                    <span className={cn('size-1.5 rounded-full', STATUS_TONES[status.id].dot)} />
                    {status.short}
                  </span>
                  <span className="text-[10px] font-semibold text-muted-foreground tabular-nums">{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="p-4">
          <AnimatePresence mode="wait">
            <BoardColumn
              key={activeStatus.id}
              status={activeStatus}
              tasks={byStatus(activeStatus.id)}
              membersById={membersById}
              onOpenTask={onOpenTask}
              onAddTask={onAddTask}
              onMoveTask={onMoveTask}
              onDeleteTask={onDeleteTask}
              compact
            />
          </AnimatePresence>
        </div>
      </div>

      {/* ديسكتوب: الأربعة أعمدة مع بعض */}
      <div className="hidden nav:block">
        <div className="flex items-start gap-4 overflow-x-auto px-6 py-5 scroll-slim">
          {STATUSES.map((status) => (
            <BoardColumn
              key={status.id}
              status={status}
              tasks={byStatus(status.id)}
              membersById={membersById}
              onOpenTask={onOpenTask}
              onAddTask={onAddTask}
              onMoveTask={onMoveTask}
              onDeleteTask={onDeleteTask}
            />
          ))}
        </div>
      </div>
    </>
  )
}
