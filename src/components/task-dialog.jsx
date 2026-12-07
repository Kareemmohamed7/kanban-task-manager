import { useEffect, useMemo, useState } from 'react'
import { Check, Plus, Send, Trash2, X } from 'lucide-react'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Input, Textarea } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PRIORITIES, PRIORITY_MAP, STATUSES, STATUS_TONES, formatShort, timeAgo } from '@/lib/data'
import { cn, uid } from '@/lib/utils'

function SectionTitle({ children, action }) {
  return (
    <div className="mb-2 flex items-center justify-between gap-2">
      <h3 className="text-[11px] font-bold tracking-wide text-muted-foreground">{children}</h3>
      {action}
    </div>
  )
}

export function TaskDialog({ open, task, isNew, members, membersById, me, onClose, onCommit, onCreate, onRequestDelete }) {
  const [draft, setDraft] = useState(task)
  const [newSubtask, setNewSubtask] = useState('')
  const [newComment, setNewComment] = useState('')
  const [labelInput, setLabelInput] = useState('')

  useEffect(() => {
    setDraft(task)
    setNewSubtask('')
    setNewComment('')
    setLabelInput('')
  }, [task])

  const status = STATUSES.find((s) => s.id === draft?.status) ?? STATUSES[0]
  const tone = STATUS_TONES[status.id]
  const priority = PRIORITY_MAP[draft?.priority] ?? PRIORITY_MAP.medium
  const doneSubtasks = draft?.subtasks.filter((s) => s.done).length ?? 0

  const patch = (changes) => {
    const next = { ...draft, ...changes }
    setDraft(next)
    if (!isNew) onCommit(next)
  }

  const addSubtask = () => {
    const title = newSubtask.trim()
    if (!title) return
    patch({ subtasks: [...draft.subtasks, { id: uid('s'), title, done: false }] })
    setNewSubtask('')
  }

  const addComment = () => {
    const text = newComment.trim()
    if (!text || !me) return
    patch({ comments: [...draft.comments, { id: uid('c'), authorId: me.id, text, at: Date.now() }] })
    setNewComment('')
  }

  const addLabel = () => {
    const value = labelInput.trim()
    if (!value || draft.labels.includes(value) || draft.labels.length >= 4) return
    patch({ labels: [...draft.labels, value] })
    setLabelInput('')
  }

  const canSubmit = useMemo(() => Boolean(draft?.title?.trim()), [draft?.title])

  if (!draft) return null

  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent
        hideClose
        className="flex max-w-3xl flex-col gap-0 overflow-hidden p-0 max-nav:h-[100dvh] max-nav:max-h-dvh max-nav:w-full max-nav:max-w-none max-nav:rounded-none max-nav:border-0"
        aria-describedby={undefined}
      >
        {/* شريط علوي */}
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-bold',
              tone.soft,
            )}
          >
            <span className={cn('size-1.5 rounded-full', tone.dot)} />
            {status.label}
          </span>
          {isNew && <span className="text-[11px] font-semibold text-muted-foreground">مهمة جديدة</span>}
          <div className="ms-auto flex items-center gap-1">
            {!isNew && (
              <Button
                variant="ghost"
                size="icon-sm"
                className="text-muted-foreground hover:text-destructive"
                onClick={() => onRequestDelete(draft)}
                aria-label="حذف المهمة"
              >
                <Trash2 />
              </Button>
            )}
            <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="إغلاق">
              <X />
            </Button>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 gap-5 overflow-y-auto p-4 scroll-slim nav:grid-cols-[1fr_15rem] nav:gap-6 nav:p-6">
          {/* المحتوى */}
          <div className="min-w-0">
            <input
              autoFocus={isNew}
              value={draft.title}
              onChange={(event) => setDraft({ ...draft, title: event.target.value })}
              onBlur={() => !isNew && patch({})}
              placeholder="عنوان المهمة"
              aria-label="عنوان المهمة"
              className="w-full border-0 bg-transparent p-0 text-lg font-extrabold tracking-tight outline-none placeholder:text-muted-foreground/60 nav:text-xl"
            />

            <div className="mt-3">
              <SectionTitle>الوصف</SectionTitle>
              <Textarea
                value={draft.description}
                onChange={(event) => setDraft({ ...draft, description: event.target.value })}
                onBlur={() => !isNew && patch({})}
                placeholder="اكتب تفاصيل المهمة، الخطوات، أو أي ملاحظات مهمة..."
                className="min-h-28 bg-background"
              />
            </div>

            <div className="mt-5">
              <SectionTitle
                action={
                  draft.subtasks.length > 0 && (
                    <span className="text-[10px] font-semibold text-muted-foreground tabular-nums">
                      {doneSubtasks}/{draft.subtasks.length}
                    </span>
                  )
                }
              >
                المهام الفرعية
              </SectionTitle>

              {draft.subtasks.length > 0 && (
                <Progress
                  value={(doneSubtasks / draft.subtasks.length) * 100}
                  className="mb-2.5"
                  indicatorClassName={doneSubtasks === draft.subtasks.length ? 'bg-emerald-500' : undefined}
                />
              )}

              <ul className="space-y-1">
                {draft.subtasks.map((subtask) => (
                  <li
                    key={subtask.id}
                    className="group flex items-center gap-2.5 rounded-lg px-1.5 py-1.5 transition-colors hover:bg-muted/60"
                  >
                    <Checkbox
                      id={subtask.id}
                      checked={subtask.done}
                      onCheckedChange={() =>
                        patch({
                          subtasks: draft.subtasks.map((s) =>
                            s.id === subtask.id ? { ...s, done: !s.done } : s,
                          ),
                        })
                      }
                    />
                    <label
                      htmlFor={subtask.id}
                      className={cn(
                        'flex-1 cursor-pointer text-[13px] leading-6',
                        subtask.done && 'text-muted-foreground line-through',
                      )}
                    >
                      {subtask.title}
                    </label>
                    <button
                      type="button"
                      onClick={() => patch({ subtasks: draft.subtasks.filter((s) => s.id !== subtask.id) })}
                      className="text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:text-destructive"
                      aria-label="حذف المهمة الفرعية"
                    >
                      <X className="size-3.5" />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-1.5 flex items-center gap-1.5">
                <Input
                  value={newSubtask}
                  onChange={(event) => setNewSubtask(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault()
                      addSubtask()
                    }
                  }}
                  placeholder="إضافة مهمة فرعية..."
                  className="h-9 bg-background text-[13px]"
                />
                <Button
                  variant="outline"
                  size="icon-sm"
                  onClick={addSubtask}
                  aria-label="إضافة"
                  className="size-9"
                >
                  <Plus />
                </Button>
              </div>
            </div>

            <div className="mt-6">
              <SectionTitle>التعليقات</SectionTitle>
              {draft.comments.length === 0 && (
                <p className="rounded-lg bg-muted/50 px-3 py-2 text-[11.5px] text-muted-foreground">
                  مفيش تعليقات لسه. اكتب أول ملاحظة على المهمة.
                </p>
              )}
              <ul className="space-y-3">
                {draft.comments.map((comment) => {
                  const author = membersById[comment.authorId]
                  return (
                    <li key={comment.id} className="flex gap-2.5">
                      <Avatar name={author?.name ?? me?.name ?? '؟'} tone={author?.tone ?? 'indigo'} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[12px] font-bold">{author?.name ?? me?.name}</span>
                          <span className="text-[10px] text-muted-foreground">{timeAgo(comment.at)}</span>
                        </div>
                        <p className="mt-0.5 text-[12.5px] leading-6 text-muted-foreground">{comment.text}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-3 flex items-end gap-2">
                <Textarea
                  value={newComment}
                  onChange={(event) => setNewComment(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !event.shiftKey) {
                      event.preventDefault()
                      addComment()
                    }
                  }}
                  placeholder="اكتب تعليق..."
                  className="min-h-10 bg-background py-2 text-[13px]"
                  rows={1}
                />
                <Button size="icon" onClick={addComment} aria-label="إرسال التعليق" disabled={!newComment.trim()}>
                  <Send />
                </Button>
              </div>
            </div>
          </div>

          {/* الخصائص */}
          <aside className="grid grid-cols-2 gap-3 self-start rounded-xl border border-border bg-muted/30 p-3 nav:block nav:space-y-3.5">
            <div className="space-y-1.5">
              <Label htmlFor="task-status">الحالة</Label>
              <Select value={draft.status} onValueChange={(value) => patch({ status: value })}>
                <SelectTrigger id="task-status" className="h-9 bg-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUSES.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="task-priority">الأولوية</Label>
              <Select value={draft.priority} onValueChange={(value) => patch({ priority: value })}>
                <SelectTrigger id="task-priority" className="h-9 bg-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PRIORITIES.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="task-assignee">المسؤول</Label>
              <Select
                value={draft.assigneeId ?? 'none'}
                onValueChange={(value) => patch({ assigneeId: value === 'none' ? null : value })}
              >
                <SelectTrigger id="task-assignee" className="h-9 bg-card">
                  <SelectValue placeholder="بدون مسؤول" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">بدون مسؤول</SelectItem>
                  {members.map((member) => (
                    <SelectItem key={member.id} value={member.id}>
                      {member.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="task-due">الموعد النهائي</Label>
              <Input
                id="task-due"
                type="date"
                value={draft.due ?? ''}
                onChange={(event) => patch({ due: event.target.value || null })}
                className="h-9 bg-card"
              />
            </div>

            <div className="col-span-2 space-y-1.5 nav:col-span-1">
              <Label htmlFor="task-labels">التصنيفات</Label>
              <div className="flex flex-wrap gap-1">
                {draft.labels.map((label) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1 rounded-md bg-card px-1.5 py-0.5 text-[10px] font-semibold ring-1 ring-border ring-inset"
                  >
                    {label}
                    <button
                      type="button"
                      onClick={() => patch({ labels: draft.labels.filter((item) => item !== label) })}
                      aria-label={`حذف التصنيف ${label}`}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <X className="size-3" />
                    </button>
                  </span>
                ))}
              </div>
              <Input
                id="task-labels"
                value={labelInput}
                onChange={(event) => setLabelInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault()
                    addLabel()
                  }
                }}
                placeholder="اكتب تصنيف واضغط Enter"
                className="h-9 bg-card text-[12px]"
                disabled={draft.labels.length >= 4}
              />
            </div>

            <div className="col-span-2 border-t border-border/70 pt-3 text-[10.5px] leading-5 text-muted-foreground nav:col-span-1">
              {!isNew && (
                <p>اتعملت: {formatShort(new Date(draft.createdAt).toISOString().slice(0, 10))}</p>
              )}
              {draft.completedAt && (
                <p className="inline-flex items-center gap-1">
                  <Check className="size-3 text-emerald-500" />
                  اكتملت: {formatShort(new Date(draft.completedAt).toISOString().slice(0, 10))}
                </p>
              )}
            </div>
          </aside>
        </div>

        {/* الفوتر */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-t border-border px-4 py-3 nav:px-6">
          <p className="text-[10.5px] text-muted-foreground">
            {isNew ? 'املأ العنوان واضغط إضافة' : 'أي تعديل بيتحفظ تلقائيًا'}
          </p>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onClose}>
              {isNew ? 'إلغاء' : 'إغلاق'}
            </Button>
            {isNew && (
              <Button size="sm" disabled={!canSubmit} onClick={() => onCreate({ ...draft, title: draft.title.trim() })}>
                إضافة المهمة
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
