import { useState } from 'react'
import {
  ChevronDown,
  Ellipsis,
  LogOut,
  Moon,
  Pencil,
  Plus,
  RotateCcw,
  Sun,
  Trash2,
} from 'lucide-react'
import { Brand } from '@/components/brand'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { COLOR_MAP } from '@/lib/data'
import { cn } from '@/lib/utils'

function ProjectRow({ project, count, active, onSelect, onEdit, onDelete }) {
  return (
    <div
      className={cn(
        'group flex items-center gap-1 rounded-lg pe-1 transition-colors',
        active ? 'bg-accent' : 'hover:bg-accent/60',
      )}
    >
      <button
        type="button"
        onClick={() => onSelect(project.id)}
        className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2 py-2 text-start"
        aria-current={active ? 'page' : undefined}
      >
        <span className={cn('size-2 shrink-0 rounded-full', (COLOR_MAP[project.color] ?? COLOR_MAP.indigo).dot)} />
        <span
          className={cn(
            'truncate text-[13px]',
            active ? 'font-bold text-foreground' : 'font-medium text-muted-foreground',
          )}
        >
          {project.name}
        </span>
      </button>

      <span className="text-[11px] font-semibold text-muted-foreground tabular-nums">{count}</span>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground/70 transition-colors hover:bg-background hover:text-foreground focus-visible:text-foreground"
            aria-label={`خيارات ${project.name}`}
          >
            <Ellipsis className="size-4" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="min-w-40">
          <DropdownMenuItem onSelect={() => onEdit(project)}>
            <Pencil />
            تعديل المشروع
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive" onSelect={() => onDelete(project)}>
            <Trash2 />
            حذف المشروع
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export function SidebarContent({
  projects,
  counts,
  activeProjectId,
  onSelectProject,
  onNewProject,
  onEditProject,
  onDeleteProject,
  members,
  memberCounts,
  stats,
  theme,
  onToggleTheme,
  onLogout,
  onReset,
  onNavigate,
  me,
}) {
  const [teamOpen, setTeamOpen] = useState(true)

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center border-b border-border px-4">
        <Brand compact />
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 scroll-slim">
        <section>
          <div className="flex items-center justify-between px-2 pb-1">
            <h2 className="text-[11px] font-bold tracking-wide text-muted-foreground">المشاريع</h2>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onNewProject}
              aria-label="مشروع جديد"
              className="text-muted-foreground"
            >
              <Plus />
            </Button>
          </div>
          <ul className="space-y-0.5">
            {projects.map((project) => (
              <li key={project.id}>
                <ProjectRow
                  project={project}
                  count={counts[project.id] ?? 0}
                  active={project.id === activeProjectId}
                  onSelect={(id) => {
                    onSelectProject(id)
                    onNavigate?.()
                  }}
                  onEdit={onEditProject}
                  onDelete={onDeleteProject}
                />
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={onNewProject}
            className="mt-1 flex w-full items-center gap-2 rounded-lg px-2 py-2 text-[12px] font-semibold text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
          >
            <Plus className="size-4" />
            مشروع جديد
          </button>
        </section>

        <section className="mt-6">
          <button
            type="button"
            onClick={() => setTeamOpen((v) => !v)}
            className="flex w-full items-center justify-between px-2 pb-1"
          >
            <h2 className="text-[11px] font-bold tracking-wide text-muted-foreground">الفريق</h2>
            <ChevronDown
              className={cn('size-3.5 text-muted-foreground transition-transform', !teamOpen && '-rotate-90')}
            />
          </button>
          {teamOpen && (
            <ul className="mt-1 space-y-0.5">
              {members.map((member) => (
                <li key={member.id} className="flex items-center gap-2.5 rounded-lg px-2 py-1.5">
                  <Avatar name={member.name} tone={member.tone} size="sm" />
                  <div className="min-w-0 flex-1 leading-tight">
                    <p className="truncate text-[12px] font-semibold">{member.name}</p>
                    <p className="truncate text-[10px] text-muted-foreground">{member.role}</p>
                  </div>
                  <span className="text-[10px] font-bold text-muted-foreground tabular-nums">
                    {memberCounts[member.id] ?? 0}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-6 rounded-xl border border-border bg-card p-3">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-muted-foreground">تقدم المشروع</p>
            <span className="text-[11px] font-bold text-primary tabular-nums">{stats.progress}%</span>
          </div>
          <Progress value={stats.progress} className="mt-2" />
          <p className="mt-2 text-[11px] text-muted-foreground">
            {stats.done} مكتملة من {stats.total} مهمة
          </p>
        </section>
      </div>

      <div className="shrink-0 border-t border-border p-3">
        <div className="mb-2 flex items-center gap-2.5 px-1">
          <Avatar name={me?.name ?? '؟'} tone={me?.tone ?? 'indigo'} size="sm" />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-[12px] font-bold">{me?.name}</p>
            <p className="truncate text-[10px] text-muted-foreground">{me?.role ?? 'عضو فريق'}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onToggleTheme}
            className="text-muted-foreground"
            aria-label={theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الغامق'}
          >
            {theme === 'dark' ? <Sun /> : <Moon />}
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onReset}
            className="text-muted-foreground"
            aria-label="إعادة البيانات التجريبية"
          >
            <RotateCcw />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onLogout}
            className="ms-auto gap-1.5 text-[12px] text-muted-foreground"
          >
            <LogOut className="size-3.5" />
            خروج
          </Button>
        </div>
      </div>
    </div>
  )
}

export function UserMenu({ me, theme, onToggleTheme, onLogout, onReset }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="rounded-full transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="حسابك"
        >
          <Avatar name={me?.name ?? '؟'} tone={me?.tone ?? 'indigo'} size="md" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-52">
        <DropdownMenuLabel className="pb-0 text-[12px] font-bold text-foreground">{me?.name}</DropdownMenuLabel>
        <DropdownMenuLabel className="pt-0 text-[11px] font-medium">{me?.role ?? 'عضو فريق'}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={onToggleTheme}>
          {theme === 'dark' ? <Sun /> : <Moon />}
          {theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الغامق'}
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={onReset}>
          <RotateCcw />
          إعادة البيانات التجريبية
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onSelect={onLogout}>
          <LogOut />
          تسجيل الخروج
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

