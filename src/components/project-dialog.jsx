import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input, Textarea } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PROJECT_COLORS } from '@/lib/data'
import { cn } from '@/lib/utils'

export function ProjectDialog({ open, project, onClose, onSave }) {
  const isEdit = Boolean(project?.id)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [color, setColor] = useState('indigo')

  useEffect(() => {
    setName(project?.name ?? '')
    setDescription(project?.description ?? '')
    setColor(project?.color ?? 'indigo')
  }, [project, open])

  const submit = (event) => {
    event.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onSave({
      id: project?.id,
      name: trimmed,
      description: description.trim(),
      color,
    })
  }

  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'تعديل المشروع' : 'مشروع جديد'}</DialogTitle>
          <DialogDescription>
            {isEdit ? 'غيّر اسم المشروع أو لونه.' : 'اختار اسم واضح ولون يميّزه في الشريط الجانبي.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="project-name">اسم المشروع</Label>
            <Input
              id="project-name"
              autoFocus
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="مثال: متجر إلكتروني"
              maxLength={40}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="project-description">وصف مختصر (اختياري)</Label>
            <Textarea
              id="project-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="سطر واحد يوضّح المشروع"
              className="min-h-20"
              maxLength={120}
            />
          </div>

          <div className="space-y-2">
            <Label>اللون</Label>
            <div className="flex flex-wrap gap-2">
              {PROJECT_COLORS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setColor(item.id)}
                  aria-label={`لون ${item.id}`}
                  aria-pressed={color === item.id}
                  className={cn(
                    'size-8 rounded-full transition-transform',
                    item.dot,
                    color === item.id ? 'ring-2 ring-foreground ring-offset-2 ring-offset-card' : 'hover:scale-110',
                  )}
                />
              ))}
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              إلغاء
            </Button>
            <Button type="submit" disabled={!name.trim()}>
              {isEdit ? 'حفظ التعديلات' : 'إضافة المشروع'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
