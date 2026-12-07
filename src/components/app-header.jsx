import { Menu, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { UserMenu } from '@/components/sidebar'
import { COLOR_MAP } from '@/lib/data'
import { cn } from '@/lib/utils'

export function AppHeader({ project, stats, me, theme, onToggleTheme, onOpenDrawer, onLogout, onReset }) {
  const color = COLOR_MAP[project?.color] ?? COLOR_MAP.indigo

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background/85 px-3 backdrop-blur-md nav:h-16 nav:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="nav:hidden"
        onClick={onOpenDrawer}
        aria-label="فتح القائمة"
      >
        <Menu />
      </Button>

      <div className="flex min-w-0 items-center gap-2.5">
        <span className={cn('hidden size-2.5 shrink-0 rounded-full nav:block', color.dot)} />
        <div className="min-w-0">
          <h1 className="truncate text-[14px] font-extrabold tracking-tight nav:text-[15px]">
            {project?.name ?? 'مشروع'}
          </h1>
          <p className="hidden truncate text-[11px] text-muted-foreground nav:block">
            {stats.total} مهمة · {stats.done} مكتملة · {stats.overdue > 0 ? `${stats.overdue} متأخرة` : 'مفيش متأخر'}
          </p>
        </div>
      </div>

      <div className="ms-auto flex items-center gap-1.5">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleTheme}
          className="hidden text-muted-foreground nav:inline-flex"
          aria-label={theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الغامق'}
        >
          {theme === 'dark' ? <Sun /> : <Moon />}
        </Button>
        <div className="hidden nav:block">
          <UserMenu me={me} theme={theme} onToggleTheme={onToggleTheme} onLogout={onLogout} onReset={onReset} />
        </div>
      </div>
    </header>
  )
}
