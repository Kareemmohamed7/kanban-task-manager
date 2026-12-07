import { useEffect, useMemo, useState } from 'react'
import { DirectionProvider } from '@radix-ui/react-direction'
import { AnimatePresence, motion } from 'motion/react'
import { Columns3, History, PieChart, Plus, Search, X } from 'lucide-react'
import { AppHeader } from '@/components/app-header'
import { BoardView } from '@/components/board-view'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { ProjectDialog } from '@/components/project-dialog'
import { SidebarContent } from '@/components/sidebar'
import { TaskDialog } from '@/components/task-dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ActivityView } from '@/components/views/activity-view'
import { OverviewView } from '@/components/views/overview-view'
import { Welcome } from '@/components/welcome'
import {
  THEME_KEY,
  computeStats,
  createSeedState,
  isOverdue,
  loadState,
  saveState,
} from '@/lib/data'
import { cn, uid } from '@/lib/utils'

const VIEWS = [
  { id: 'board', label: 'اللوحة', icon: Columns3 },
  { id: 'overview', label: 'نظرة عامة', icon: PieChart },
  { id: 'activity', label: 'النشاط', icon: History },
]

const FILTERS = [
  { id: 'all', label: 'كل المهام' },
  { id: 'mine', label: 'مهامي' },
  { id: 'urgent', label: 'عاجلة' },
  { id: 'overdue', label: 'متأخرة' },
]

/** يطبّق تعديل مهمة ويولّد سجل النشاط المناسب */
function applyTaskUpdate(prev, nextTask) {
  const old = prev.tasks.find((task) => task.id === nextTask.id)
  if (!old) {
    return {
      ...prev,
      tasks: [...prev.tasks, { ...nextTask, createdAt: nextTask.createdAt ?? Date.now() }],
    }
  }

  const next = {
    ...nextTask,
    completedAt: nextTask.status === 'done' ? (old.completedAt ?? Date.now()) : null,
  }

  let out = { ...prev, tasks: prev.tasks.map((task) => (task.id === next.id ? next : task)) }
  const base = { projectId: next.projectId, taskTitle: next.title || old.title }

  if (old.status !== next.status) {
    out = withActivity(out, {
      kind: next.status === 'done' ? 'complete' : 'move',
      from: old.status,
      to: next.status,
      ...base,
    })
  }

  const newlyDone = next.subtasks.find(
    (subtask) => subtask.done && !old.subtasks.some((item) => item.id === subtask.id && item.done),
  )
  if (newlyDone) {
    out = withActivity(out, { kind: 'subtask', detail: newlyDone.title, ...base })
  }

  const newComment = next.comments.find((comment) => !old.comments.some((item) => item.id === comment.id))
  if (newComment) {
    out = withActivity(out, { kind: 'comment', ...base })
  }

  return out
}

function withActivity(state, entry) {
  return {
    ...state,
    activity: [
      { id: uid('a'), at: Date.now(), memberId: state.me?.id ?? null, ...entry },
      ...state.activity,
    ].slice(0, 150),
  }
}

export default function App() {
  const [state, setState] = useState(loadState)
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) ?? 'light')
  const [activeProjectId, setActiveProjectId] = useState(null)
  const [view, setView] = useState('board')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [dialog, setDialog] = useState(null)
  const [projectDialog, setProjectDialog] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [projectToDelete, setProjectToDelete] = useState(null)
  const [resetOpen, setResetOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const me = state.me
  const project = state.projects.find((item) => item.id === activeProjectId) ?? state.projects[0]

  useEffect(() => {
    saveState(state)
  }, [state])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  const membersById = useMemo(
    () => Object.fromEntries(state.members.map((member) => [member.id, member])),
    [state.members],
  )

  const tasks = useMemo(
    () => state.tasks.filter((task) => task.projectId === project?.id),
    [state.tasks, project?.id],
  )

  const stats = useMemo(() => computeStats(tasks), [tasks])

  const counts = useMemo(() => {
    const map = {}
    state.tasks.forEach((task) => {
      map[task.projectId] = (map[task.projectId] ?? 0) + 1
    })
    return map
  }, [state.tasks])

  const memberCounts = useMemo(() => {
    const map = {}
    tasks.forEach((task) => {
      if (!task.assigneeId || task.status === 'done') return
      map[task.assigneeId] = (map[task.assigneeId] ?? 0) + 1
    })
    return map
  }, [tasks])

  const visibleTasks = useMemo(() => {
    const query = search.trim()
    return tasks.filter((task) => {
      const matchesQuery =
        !query ||
        task.title.includes(query) ||
        task.description.includes(query) ||
        task.labels.some((label) => label.includes(query))
      if (!matchesQuery) return false
      if (filter === 'mine') return task.assigneeId === me?.id
      if (filter === 'urgent') return task.priority === 'urgent'
      if (filter === 'overdue') return isOverdue(task)
      return true
    })
  }, [tasks, search, filter, me?.id])

  const filterCounts = useMemo(
    () => ({
      all: tasks.length,
      mine: tasks.filter((task) => task.assigneeId === me?.id).length,
      urgent: tasks.filter((task) => task.priority === 'urgent').length,
      overdue: tasks.filter(isOverdue).length,
    }),
    [tasks, me?.id],
  )

  const projectActivity = useMemo(
    () => state.activity.filter((entry) => entry.projectId === project?.id),
    [state.activity, project?.id],
  )

  /* ------------------------------ الإجراءات ------------------------------ */

  const toggleTheme = () => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))

  function signIn(name) {
    setState((prev) => {
      const existing =
        prev.members.find((member) => member.name === name) ??
        prev.members.find((member) => member.name.includes(name) || name.includes(member.name))
      if (existing) return { ...prev, me: existing }
      const created = { id: uid('m'), name, role: 'عضو فريق', tone: 'sky' }
      return { ...prev, members: [...prev.members, created], me: created }
    })
  }

  function signOut() {
    setState((prev) => ({ ...prev, me: null }))
    setDrawerOpen(false)
    setView('board')
  }

  function resetDemo() {
    setState((prev) => ({ ...createSeedState(), me: prev.me }))
    setActiveProjectId(null)
    setFilter('all')
    setSearch('')
  }

  function openNewTask(status = 'todo') {
    setDialog({
      isNew: true,
      task: {
        id: uid('t'),
        projectId: project?.id,
        title: '',
        description: '',
        status,
        priority: 'medium',
        assigneeId: me?.id ?? null,
        due: null,
        labels: [],
        subtasks: [],
        comments: [],
        createdAt: Date.now(),
      },
    })
  }

  function openTask(task) {
    setDialog({ isNew: false, task })
  }

  function createTask(task) {
    setState((prev) =>
      withActivity(
        { ...prev, tasks: [...prev.tasks, { ...task, createdAt: Date.now() }] },
        { kind: 'create', taskTitle: task.title, projectId: task.projectId },
      ),
    )
    setDialog(null)
  }

  function updateTask(next) {
    setState((prev) => applyTaskUpdate(prev, next))
  }

  function moveTask(taskId, status) {
    setState((prev) => {
      const task = prev.tasks.find((item) => item.id === taskId)
      if (!task || task.status === status) return prev
      return applyTaskUpdate(prev, { ...task, status })
    })
  }

  function deleteTask(task) {
    setState((prev) =>
      withActivity(
        { ...prev, tasks: prev.tasks.filter((item) => item.id !== task.id) },
        { kind: 'delete', taskTitle: task.title, projectId: task.projectId },
      ),
    )
    setDialog(null)
  }

  function saveProject(data) {
    if (data.id) {
      setState((prev) => ({
        ...prev,
        projects: prev.projects.map((item) => (item.id === data.id ? { ...item, ...data } : item)),
      }))
      return
    }
    const id = uid('p')
    setState((prev) => ({
      ...prev,
      projects: [...prev.projects, { id, name: data.name, color: data.color, description: data.description }],
    }))
    setActiveProjectId(id)
    setView('board')
  }

  function deleteProject(target) {
    if (state.projects.length <= 1) return
    setState((prev) => {
      const projects = prev.projects.filter((item) => item.id !== target.id)
      return {
        ...prev,
        projects,
        tasks: prev.tasks.filter((task) => task.projectId !== target.id),
        activity: prev.activity.filter((entry) => entry.projectId !== target.id),
      }
    })
    setActiveProjectId((current) => (current === target.id ? null : current))
  }

  /* ------------------------------ الشاشات ------------------------------ */

  if (!me) {
    return <Welcome onEnter={signIn} suggestions={state.members.slice(0, 3)} />
  }

  const sidebarProps = {
    projects: state.projects,
    counts,
    activeProjectId: project?.id,
    onSelectProject: (id) => {
      setActiveProjectId(id)
      setSearch('')
      setFilter('all')
    },
    onNewProject: () => setProjectDialog({ project: null }),
    onEditProject: (item) => setProjectDialog({ project: item }),
    onDeleteProject: (item) => setProjectToDelete(item),
    members: state.members,
    memberCounts,
    stats,
    theme,
    onToggleTheme: toggleTheme,
    onLogout: signOut,
    onReset: () => setResetOpen(true),
    me,
  }

  return (
    <DirectionProvider dir="rtl">
    <div className="flex min-h-dvh bg-background">
      <aside className="sticky top-0 hidden h-dvh w-[272px] shrink-0 border-e border-border bg-card/40 nav:block">
        <SidebarContent {...sidebarProps} />
      </aside>

      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent side="right" className="p-0">
          <SidebarContent {...sidebarProps} onNavigate={() => setDrawerOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader
          project={project}
          stats={stats}
          me={me}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenDrawer={() => setDrawerOpen(true)}
          onLogout={signOut}
          onReset={() => setResetOpen(true)}
        />

        {/* شريط الأدوات */}
        <div className="sticky top-14 z-20 border-b border-border bg-background/85 backdrop-blur-md nav:top-16">
          <div className="flex items-center gap-2 px-3 pt-3 nav:px-6">
            <Tabs value={view} onValueChange={setView}>
              <TabsList className="h-9">
                {VIEWS.map((item) => (
                  <TabsTrigger key={item.id} value={item.id} className="px-2.5">
                    <item.icon className="hidden nav:block" />
                    {item.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            <div className="ms-auto flex items-center gap-2">
              {view === 'board' && (
                <div className="relative hidden nav:block">
                  <Search className="pointer-events-none absolute start-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="ابحث في المهام..."
                    aria-label="بحث في المهام"
                    className="h-9 w-52 bg-card ps-8 text-[12.5px]"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch('')}
                      className="absolute end-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      aria-label="مسح البحث"
                    >
                      <X className="size-3.5" />
                    </button>
                  )}
                </div>
              )}
              <Button size="sm" className="hidden h-9 gap-1.5 nav:inline-flex" onClick={() => openNewTask('todo')}>
                <Plus className="size-3.5" />
                مهمة جديدة
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="size-9 nav:hidden"
                onClick={() => setSearchOpen((value) => !value)}
                aria-label={searchOpen ? 'إغلاق البحث' : 'بحث'}
                aria-expanded={searchOpen}
              >
                {searchOpen ? <X /> : <Search />}
              </Button>
              <Button
                size="icon"
                className="size-9 nav:hidden"
                onClick={() => openNewTask('todo')}
                aria-label="مهمة جديدة"
              >
                <Plus />
              </Button>
            </div>
          </div>

          {view === 'board' && (
            <>
              <div className={cn('px-3 pt-2 nav:hidden', !searchOpen && 'hidden')}>
                <div className="relative">
                  <Search className="pointer-events-none absolute start-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="ابحث في المهام..."
                    aria-label="بحث في المهام"
                    className="h-9 bg-card ps-8 text-[12.5px]"
                    autoFocus={searchOpen}
                  />
                </div>
              </div>

              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto px-3 py-2.5 nav:px-6">
                {FILTERS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    className={cn(
                      'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-semibold transition-colors',
                      filter === item.id
                        ? 'border-primary/30 bg-primary/10 text-primary'
                        : 'border-border bg-card text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {item.label}
                    <span className="text-[10px] tabular-nums opacity-70">{filterCounts[item.id]}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <main className="flex min-h-0 flex-1 flex-col">
          {!project ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-20 text-center">
              <p className="text-sm font-bold">مفيش مشاريع</p>
              <p className="text-xs text-muted-foreground">ابدأ بمشروع جديد عشان تضيف مهام.</p>
              <Button onClick={() => setProjectDialog({ project: null })}>
                <Plus className="size-4" />
                مشروع جديد
              </Button>
            </div>
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${view}-${project.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="flex min-h-0 flex-1 flex-col"
              >
                {view === 'board' && (
                  <BoardView
                    tasks={visibleTasks}
                    membersById={membersById}
                    onOpenTask={openTask}
                    onAddTask={openNewTask}
                    onMoveTask={moveTask}
                    onDeleteTask={setDeleteTarget}
                    emptyReason={
                      search || filter !== 'all'
                        ? 'مفيش مهمة مطابقة للبحث أو الفلتر الحالي.'
                        : 'أضف أول مهمة في المشروع.'
                    }
                  />
                )}
                {view === 'overview' && (
                  <OverviewView
                    state={state}
                    tasks={tasks}
                    stats={stats}
                    membersById={membersById}
                    onOpenTask={openTask}
                  />
                )}
                {view === 'activity' && (
                  <ActivityView activity={projectActivity} membersById={membersById} />
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </main>
      </div>

      <TaskDialog
        open={Boolean(dialog)}
        task={dialog?.task ?? null}
        isNew={Boolean(dialog?.isNew)}
        members={state.members}
        membersById={membersById}
        me={me}
        onClose={() => setDialog(null)}
        onCommit={updateTask}
        onCreate={createTask}
        onRequestDelete={(task) => {
          setDialog(null)
          setDeleteTarget(task)
        }}
      />

      <ProjectDialog
        open={Boolean(projectDialog)}
        project={projectDialog?.project ?? null}
        onClose={() => setProjectDialog(null)}
        onSave={(data) => {
          saveProject(data)
          setProjectDialog(null)
        }}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(value) => !value && setDeleteTarget(null)}
        title="حذف المهمة؟"
        description={`«${deleteTarget?.title ?? ''}» هتتحذف من اللوحة نهائيًا.`}
        onConfirm={() => deleteTarget && deleteTask(deleteTarget)}
      />

      <ConfirmDialog
        open={Boolean(projectToDelete)}
        onOpenChange={(value) => !value && setProjectToDelete(null)}
        title="حذف المشروع؟"
        description={`«${projectToDelete?.name ?? ''}» وكل مهامه هيتحذفوا نهائيًا.`}
        onConfirm={() => projectToDelete && deleteProject(projectToDelete)}
      />

      <ConfirmDialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        title="إعادة البيانات التجريبية؟"
        description="كل المشاريع والمهام اللي أضفتها هتترجع للنسخة الأصلية."
        confirmLabel="إعادة"
        onConfirm={resetDemo}
      />
    </div>
    </DirectionProvider>
  )
}
