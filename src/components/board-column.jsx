import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TaskCard } from '@/components/task-card'
import { STATUS_TONES } from '@/lib/data'
import { cn } from '@/lib/utils'

export function BoardColumn({
  status,
  tasks,
  membersById,
  onOpenTask,
  onAddTask,
  onMoveTask,
  onDeleteTask,
  compact = false,
}) {
  const [isOver, setIsOver] = useState(false)
  const tone = STATUS_TONES[status.id]

  const handleDrop = (event) => {
    event.preventDefault()
    setIsOver(false)
    const taskId = event.dataTransfer.getData('text/plain')
    if (taskId) onMoveTask(taskId, status.id)
  }

  return (
    <section
      onDragOver={(event) => {
        event.preventDefault()
        event.dataTransfer.dropEffect = 'move'
        setIsOver(true)
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOver(false)
      }}
      onDrop={handleDrop}
      aria-label={`عمود ${status.label}`}
      className={cn(
        'flex flex-col rounded-2xl border border-border bg-muted/40 transition-colors',
        compact ? 'w-full' : 'w-[268px] shrink-0 xl:w-auto xl:min-w-0 xl:flex-1',
        isOver && 'border-primary/50 bg-primary/5 ring-2 ring-primary/20',
      )}
    >
      <header className="flex items-center gap-2 px-3 pt-3 pb-2">
        <span className={cn('size-2 rounded-full', tone.dot)} />
        <h3 className="text-[12.5px] font-bold">{status.label}</h3>
        <span className="rounded-md bg-background px-1.5 text-[10px] font-bold text-muted-foreground tabular-nums ring-1 ring-border ring-inset">
          {tasks.length}
        </span>
        <Button
          variant="ghost"
          size="icon-sm"
          className="ms-auto text-muted-foreground hover:bg-background"
          onClick={() => onAddTask(status.id)}
          aria-label={`إضافة مهمة في ${status.label}`}
        >
          <Plus />
        </Button>
      </header>

      <div
        className={cn(
          'flex flex-col gap-2 px-2 pb-2',
          compact ? '' : 'min-h-24 overflow-y-auto scroll-slim nav:max-h-[calc(100dvh-16rem)]',
        )}
      >
        <AnimatePresence initial={false}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              member={membersById[task.assigneeId]}
              onOpen={onOpenTask}
              onMove={onMoveTask}
              onDelete={onDeleteTask}
            />
          ))}
        </AnimatePresence>

        {tasks.length === 0 && (
          <div
            className={cn(
              'flex flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-border/80 px-3 py-6 text-center',
              isOver && 'border-primary/40',
            )}
          >
            <p className="text-[11px] font-semibold text-muted-foreground">مفيش مهام هنا</p>
            <p className="text-[10px] text-muted-foreground/70">
              {isOver ? 'سيب البطاقة هنا' : 'اسحب مهمة أو أضف واحدة'}
            </p>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => onAddTask(status.id)}
        className="mx-2 mb-2 flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
      >
        <Plus className="size-3.5" />
        إضافة مهمة
      </button>
    </section>
  )
}
