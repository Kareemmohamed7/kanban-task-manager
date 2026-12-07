/* ------------------------------------------------------------------
   بيانات التطبيق: الحالة الابتدائية، الأدوات المساعدة، والتنسيق العربي
   كل البيانات محلية (localStorage) — مفيش سيرفر ولا حسابات.
------------------------------------------------------------------- */

export const STORAGE_KEY = 'tadaffuq.state.v2'
export const USER_KEY = 'tadaffuq.user.v1'
export const THEME_KEY = 'tadaffuq.theme.v1'

export const STATUSES = [
  { id: 'todo', label: 'للعمل', short: 'للعمل', hint: 'مستنية حد يبدأ فيها' },
  { id: 'doing', label: 'قيد التنفيذ', short: 'تنفيذ', hint: 'شغالين عليها دلوقتي' },
  { id: 'review', label: 'مراجعة', short: 'مراجعة', hint: 'مستنية موافقة أو تعديل' },
  { id: 'done', label: 'تم', short: 'تم', hint: 'خلصت واتسلّمت' },
]

export const STATUS_TONES = {
  todo: {
    dot: 'bg-slate-400',
    soft: 'bg-slate-100 text-slate-600 dark:bg-slate-500/15 dark:text-slate-300',
    bar: 'bg-slate-400',
  },
  doing: {
    dot: 'bg-indigo-500',
    soft: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
    bar: 'bg-indigo-500',
  },
  review: {
    dot: 'bg-amber-500',
    soft: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    bar: 'bg-amber-500',
  },
  done: {
    dot: 'bg-emerald-500',
    soft: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    bar: 'bg-emerald-500',
  },
}

export const PRIORITIES = [
  {
    id: 'urgent',
    label: 'عاجل',
    className: 'bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-500/25',
  },
  {
    id: 'high',
    label: 'عالي',
    className: 'bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/25',
  },
  {
    id: 'medium',
    label: 'متوسط',
    className: 'bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-500/10 dark:text-sky-300 dark:ring-sky-500/25',
  },
  {
    id: 'low',
    label: 'منخفض',
    className: 'bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-500/10 dark:text-slate-300 dark:ring-slate-500/25',
  },
]

export const PRIORITY_MAP = Object.fromEntries(PRIORITIES.map((p) => [p.id, p]))

export const PROJECT_COLORS = [
  { id: 'indigo', dot: 'bg-indigo-500', soft: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300' },
  { id: 'emerald', dot: 'bg-emerald-500', soft: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300' },
  { id: 'amber', dot: 'bg-amber-500', soft: 'bg-amber-500/10 text-amber-600 dark:text-amber-300' },
  { id: 'rose', dot: 'bg-rose-500', soft: 'bg-rose-500/10 text-rose-600 dark:text-rose-300' },
  { id: 'sky', dot: 'bg-sky-500', soft: 'bg-sky-500/10 text-sky-600 dark:text-sky-300' },
  { id: 'violet', dot: 'bg-violet-500', soft: 'bg-violet-500/10 text-violet-600 dark:text-violet-300' },
  { id: 'teal', dot: 'bg-teal-500', soft: 'bg-teal-500/10 text-teal-600 dark:text-teal-300' },
]

export const COLOR_MAP = Object.fromEntries(PROJECT_COLORS.map((c) => [c.id, c]))

export const AVATAR_TONES = {
  indigo: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200',
  emerald: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200',
  amber: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200',
  rose: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200',
  sky: 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-200',
  violet: 'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-200',
  teal: 'bg-teal-100 text-teal-700 dark:bg-teal-500/20 dark:text-teal-200',
}

/* ---------------------------- التواريخ ---------------------------- */

const pad = (n) => String(n).padStart(2, '0')

export const toISO = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

export const todayISO = () => toISO(new Date())

export const addDays = (days, from = new Date()) => {
  const d = new Date(from)
  d.setDate(d.getDate() + days)
  return toISO(d)
}

export const parseISO = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const daysDiff = (fromISO, toISOValue) =>
  Math.round((parseISO(toISOValue) - parseISO(fromISO)) / 86400000)

const dayFormatter = new Intl.DateTimeFormat('ar-EG', {
  day: 'numeric',
  month: 'long',
  numberingSystem: 'latn',
})

const shortFormatter = new Intl.DateTimeFormat('ar-EG', {
  day: 'numeric',
  month: 'short',
  numberingSystem: 'latn',
})

const weekdayFormatter = new Intl.DateTimeFormat('ar-EG', {
  weekday: 'long',
  numberingSystem: 'latn',
})

export const formatDate = (iso) => (iso ? dayFormatter.format(parseISO(iso)) : '')
export const formatShort = (iso) => (iso ? shortFormatter.format(parseISO(iso)) : '')
export const formatWeekday = (iso) => (iso ? weekdayFormatter.format(parseISO(iso)) : '')

export const isOverdue = (task) =>
  Boolean(task.due) && task.status !== 'done' && task.due < todayISO()

/** وصف مختصر للموعد النهائي + لونه */
export function dueMeta(task) {
  if (!task.due) return null
  const diff = daysDiff(todayISO(), task.due)

  if (task.status === 'done') {
    return { label: formatShort(task.due), tone: 'muted' }
  }
  if (diff < 0) {
    const days = Math.abs(diff)
    return { label: days === 1 ? 'متأخر يوم' : `متأخر ${days} أيام`, tone: 'danger' }
  }
  if (diff === 0) return { label: 'النهاردة', tone: 'warning' }
  if (diff === 1) return { label: 'بكرة', tone: 'warning' }
  if (diff <= 7) return { label: `بعد ${diff} أيام`, tone: 'soon' }
  return { label: formatShort(task.due), tone: 'muted' }
}

export const DUE_TONES = {
  danger: 'bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-500/25',
  warning:
    'bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/25',
  soon: 'bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-500/10 dark:text-sky-300 dark:ring-sky-500/25',
  muted:
    'bg-muted text-muted-foreground ring-border',
}

export function timeAgo(timestamp) {
  const diff = Date.now() - timestamp
  const minutes = Math.round(diff / 60000)
  if (minutes < 1) return 'دلوقتي'
  if (minutes < 60) return `منذ ${minutes} دقيقة`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `منذ ${hours} ساعة`
  const days = Math.round(hours / 24)
  if (days === 1) return 'امبارح'
  if (days < 30) return `منذ ${days} يوم`
  return formatShort(toISO(new Date(timestamp)))
}

export function formatClock(timestamp) {
  return new Intl.DateTimeFormat('ar-EG', {
    hour: '2-digit',
    minute: '2-digit',
    numberingSystem: 'latn',
  }).format(new Date(timestamp))
}

/* ---------------------------- البيانات الابتدائية ---------------------------- */

const member = (id, name, role, tone) => ({ id, name, role, tone })

function makeTasks() {
  const t = (task) => ({
    labels: [],
    subtasks: [],
    comments: [],
    createdAt: Date.now() - 86400000 * 6,
    ...task,
  })

  return [
    t({
      id: 't1',
      projectId: 'p1',
      title: 'تصميم صفحة تفاصيل المنتج',
      description:
        'صفحة واحدة تجمع الصور، السعر، المقاسات، واللون، مع زرار إضافة للسلة ثابت على الموبايل.',
      status: 'todo',
      priority: 'high',
      assigneeId: 'm2',
      due: addDays(3),
      labels: ['تصميم', 'واجهة'],
      subtasks: [
        { id: 's1', title: 'وايرفريم سريع للمقاسات', done: true },
        { id: 's2', title: 'نسخة موبايل من الصفحة', done: false },
        { id: 's3', title: 'مراجعة مع فريق المتجر', done: false },
      ],
    }),
    t({
      id: 't2',
      projectId: 'p1',
      title: 'إعداد بوابة الدفع للتجربة',
      description: 'ربط حساب تجريبي، اختبار الدفع بالبطاقة والمحفظة، والتأكد من رسائل الفشل.',
      status: 'todo',
      priority: 'urgent',
      assigneeId: 'm3',
      due: addDays(-1),
      labels: ['باك إند', 'دفع'],
      comments: [
        {
          id: 'c1',
          authorId: 'm1',
          text: 'محتاجين بيئة الاختبار قبل آخر الشهر عشان نجرّب رحلة الشراء كاملة.',
          at: Date.now() - 3600 * 1000 * 5,
        },
      ],
    }),
    t({
      id: 't3',
      projectId: 'p1',
      title: 'كتابة نصوص الصفحة الرئيسية',
      description: 'عنوان واضح، ٣ نقاط فايدة، ونصوص الأزرار — من غير مبالغة في الوصف.',
      status: 'todo',
      priority: 'medium',
      assigneeId: 'm4',
      due: addDays(6),
      labels: ['محتوى'],
    }),
    t({
      id: 't4',
      projectId: 'p1',
      title: 'تحسين سرعة الصفحة الرئيسية',
      description: 'تقليل حجم الصور، تقسيم الحزم، وقياس النتيجة قبل وبعد على موبايل متوسط.',
      status: 'todo',
      priority: 'high',
      assigneeId: 'm1',
      due: addDays(4),
      labels: ['أداء'],
      subtasks: [
        { id: 's4', title: 'قياس الأداء الحالي', done: true },
        { id: 's5', title: 'ضغط صور المنتجات', done: false },
      ],
    }),
    t({
      id: 't5',
      projectId: 'p1',
      title: 'تنبيهات نفاد المخزون',
      description: 'إيميل تلقائي لصاحب المتجر لما الكمية تنزل تحت الحد الأدنى.',
      status: 'todo',
      priority: 'low',
      assigneeId: 'm3',
      due: addDays(12),
      labels: ['باك إند'],
    }),
    t({
      id: 't6',
      projectId: 'p1',
      title: 'ربط السلة بالـAPI',
      description: 'إضافة، تعديل كمية، وحذف — مع تحديث فوري للإجمالي بدون إعادة تحميل الصفحة.',
      status: 'doing',
      priority: 'high',
      assigneeId: 'm1',
      due: addDays(2),
      labels: ['واجهة', 'API'],
      subtasks: [
        { id: 's6', title: 'إضافة منتج للسلة', done: true },
        { id: 's7', title: 'تعديل الكمية', done: true },
        { id: 's8', title: 'حساب الإجمالي والضريبة', done: false },
        { id: 's9', title: 'حالة السلة الفاضية', done: false },
      ],
      comments: [
        {
          id: 'c2',
          authorId: 'm2',
          text: 'شكل السلة الفاضية محتاج تصميم — هبعته قبل آخر اليوم.',
          at: Date.now() - 3600 * 1000 * 2,
        },
      ],
    }),
    t({
      id: 't7',
      projectId: 'p1',
      title: 'اختبار رحلة الشراء على الموبايل',
      description: 'من صفحة المنتج لحد تأكيد الطلب على أندرويد و iOS، مع تسجيل أي عقبة.',
      status: 'doing',
      priority: 'medium',
      assigneeId: 'm4',
      due: addDays(1),
      labels: ['اختبار'],
    }),
    t({
      id: 't8',
      projectId: 'p1',
      title: 'تصميم لوحة إدارة الطلبات',
      description: 'جدول طلبات بفلاتر بالحالة والتاريخ، وشاشة تفاصيل لكل طلب.',
      status: 'doing',
      priority: 'medium',
      assigneeId: 'm2',
      due: addDays(5),
      labels: ['تصميم', 'لوحة تحكم'],
    }),
    t({
      id: 't9',
      projectId: 'p1',
      title: 'صفحة تتبع الطلب',
      description: 'المستخدم يدخل رقم الطلب ويشوف حالته وخطوات الشحن.',
      status: 'review',
      priority: 'medium',
      assigneeId: 'm1',
      due: addDays(2),
      labels: ['واجهة'],
      comments: [
        {
          id: 'c3',
          authorId: 'm4',
          text: 'جرّبتها على ٣ متصفحات، شغالة. بس محتاجين نص أوضح لما الطلب يكون ملغي.',
          at: Date.now() - 3600 * 1000 * 9,
        },
      ],
    }),
    t({
      id: 't10',
      projectId: 'p1',
      title: 'إيميلات ما بعد الشراء',
      description: 'تأكيد الطلب، ثم إشعار بالشحن — بقالب واحد ونصوص عربية واضحة.',
      status: 'review',
      priority: 'high',
      assigneeId: 'm3',
      due: todayISO(),
      labels: ['باك إند', 'محتوى'],
    }),
    t({
      id: 't11',
      projectId: 'p1',
      title: 'إعداد المتجر والإعدادات الأساسية',
      description: 'الشحن، الضرائب، بيانات المتجر، وصلاحيات فريق العمل.',
      status: 'done',
      priority: 'medium',
      assigneeId: 'm3',
      due: addDays(-6),
      labels: ['إعداد'],
      completedAt: Date.now() - 86400000 * 5,
    }),
    t({
      id: 't12',
      projectId: 'p1',
      title: 'شعار المتجر والهوية اللونية',
      description: 'شعار بسيط يشتغل على خلفية فاتحة وغامقة، مع درجات اللون الأساسية.',
      status: 'done',
      priority: 'low',
      assigneeId: 'm2',
      due: addDays(-9),
      labels: ['هوية'],
      completedAt: Date.now() - 86400000 * 8,
    }),
    t({
      id: 't13',
      projectId: 'p1',
      title: 'صفحة تسجيل الدخول وإنشاء حساب',
      description: 'تسجيل بالبريد، استعادة كلمة المرور، ورسائل خطأ مفهومة.',
      status: 'done',
      priority: 'high',
      assigneeId: 'm1',
      due: addDays(-3),
      labels: ['واجهة'],
      completedAt: Date.now() - 86400000 * 2,
    }),
    t({
      id: 't14',
      projectId: 'p1',
      title: 'ربط شركة الشحن',
      description: 'حساب تجريبي، حساب تكلفة الشحن حسب المحافظة، وطباعة بوليصة.',
      status: 'done',
      priority: 'medium',
      assigneeId: 'm3',
      due: addDays(-2),
      labels: ['باك إند'],
      completedAt: Date.now() - 86400000 * 1,
    }),
    /* المشروع الثاني */
    t({
      id: 't20',
      projectId: 'p2',
      title: 'خطة محتوى الوحدة الأولى',
      description: 'تقسيم الدروس، مدة كل درس، والتمارين اللي بعد كل جزء.',
      status: 'doing',
      priority: 'high',
      assigneeId: 'm4',
      due: addDays(2),
      labels: ['محتوى'],
    }),
    t({
      id: 't21',
      projectId: 'p2',
      title: 'مشغّل الفيديو مع تتبع التقدم',
      description: 'يفتكر آخر نقطة اتفرج عليها، ويعلّم الدرس كامل لما يخلص.',
      status: 'todo',
      priority: 'high',
      assigneeId: 'm1',
      due: addDays(5),
      labels: ['واجهة'],
    }),
    t({
      id: 't22',
      projectId: 'p2',
      title: 'صفحة الكورس',
      description: 'نظرة عامة، محتوى الكورس، المدرّس، والأسعار.',
      status: 'review',
      priority: 'medium',
      assigneeId: 'm2',
      due: todayISO(),
      labels: ['تصميم'],
    }),
    t({
      id: 't23',
      projectId: 'p2',
      title: 'تسجيل الطلاب والمجموعات',
      description: 'دعوة بالبريد، مجموعات، وصلاحيات المدرّس.',
      status: 'done',
      priority: 'medium',
      assigneeId: 'm3',
      due: addDays(-4),
      labels: ['باك إند'],
      completedAt: Date.now() - 86400000 * 3,
    }),
    /* المشروع الثالث */
    t({
      id: 't30',
      projectId: 'p3',
      title: 'شاشة تذكير الأدوية',
      description: 'مواعيد واضحة، تأكيد أخذ الدواء، وتنبيه لولي الأمر لو فاتت الجرعة.',
      status: 'doing',
      priority: 'urgent',
      assigneeId: 'm1',
      due: addDays(1),
      labels: ['موبايل'],
    }),
    t({
      id: 't31',
      projectId: 'p3',
      title: 'مراجعة سهولة الاستخدام مع كبار السن',
      description: 'خط أكبر، تباين أعلى، وأزرار أوضح — تجربة مع ٣ مستخدمين.',
      status: 'todo',
      priority: 'high',
      assigneeId: 'm4',
      due: addDays(7),
      labels: ['اختبار'],
    }),
    t({
      id: 't32',
      projectId: 'p3',
      title: 'أيقونة التطبيق وشاشة البداية',
      status: 'review',
      priority: 'low',
      assigneeId: 'm2',
      due: addDays(3),
      labels: ['تصميم'],
    }),
    /* المشروع الرابع */
    t({
      id: 't40',
      projectId: 'p4',
      title: 'قسم الأعمال السابقة',
      description: '٤ نماذج مع صورة، وصف سطرين، ورابط للمشروع.',
      status: 'todo',
      priority: 'medium',
      assigneeId: 'm2',
      due: addDays(9),
      labels: ['تصميم'],
    }),
    t({
      id: 't41',
      projectId: 'p4',
      title: 'نموذج تواصل مع تحقق من المدخلات',
      status: 'done',
      priority: 'medium',
      assigneeId: 'm1',
      due: addDays(-2),
      labels: ['واجهة'],
      completedAt: Date.now() - 86400000 * 2,
    }),
  ]
}

export function createSeedState() {
  return {
    version: 2,
    projects: [
      { id: 'p1', name: 'متجر السفير', color: 'indigo', description: 'متجر إلكتروني للمنظفات ومستلزمات البيت' },
      { id: 'p2', name: 'منصة تعلّم', color: 'emerald', description: 'كورسات مسجلة مع تتبع تقدم الطالب' },
      { id: 'p3', name: 'تطبيق رعاية', color: 'rose', description: 'متابعة أدوية ومواعيد لكبار السن' },
      { id: 'p4', name: 'الموقع التعريفي', color: 'amber', description: 'موقع بسيط للتعريف بالخدمات' },
    ],
    members: [
      member('m1', 'كريم محمد', 'واجهات أمامية', 'indigo'),
      member('m2', 'سارة عبد الله', 'تصميم واجهات', 'violet'),
      member('m3', 'محمد فتحي', 'باك إند', 'emerald'),
      member('m4', 'نور حسن', 'منتج واختبار', 'amber'),
    ],
    tasks: makeTasks(),
    activity: [
      {
        id: 'a1',
        kind: 'move',
        projectId: 'p1',
        memberId: 'm1',
        taskTitle: 'صفحة تتبع الطلب',
        from: 'doing',
        to: 'review',
        at: Date.now() - 1000 * 60 * 42,
      },
      {
        id: 'a2',
        kind: 'comment',
        projectId: 'p1',
        memberId: 'm4',
        taskTitle: 'صفحة تتبع الطلب',
        at: Date.now() - 1000 * 60 * 55,
      },
      {
        id: 'a3',
        kind: 'create',
        projectId: 'p1',
        memberId: 'm4',
        taskTitle: 'اختبار رحلة الشراء على الموبايل',
        at: Date.now() - 1000 * 60 * 60 * 4,
      },
      {
        id: 'a4',
        kind: 'subtask',
        projectId: 'p1',
        memberId: 'm1',
        taskTitle: 'ربط السلة بالـAPI',
        detail: 'تعديل الكمية',
        at: Date.now() - 1000 * 60 * 60 * 7,
      },
      {
        id: 'a5',
        kind: 'move',
        projectId: 'p1',
        memberId: 'm3',
        taskTitle: 'إيميلات ما بعد الشراء',
        from: 'doing',
        to: 'review',
        at: Date.now() - 1000 * 60 * 60 * 20,
      },
      {
        id: 'a6',
        kind: 'complete',
        projectId: 'p1',
        memberId: 'm3',
        taskTitle: 'ربط شركة الشحن',
        at: Date.now() - 1000 * 60 * 60 * 30,
      },
      {
        id: 'a7',
        kind: 'create',
        projectId: 'p1',
        memberId: 'm2',
        taskTitle: 'تصميم لوحة إدارة الطلبات',
        at: Date.now() - 1000 * 60 * 60 * 52,
      },
    ],
    me: null,
  }
}

/* ---------------------------- قراءة/حفظ ---------------------------- */

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return createSeedState()
    const parsed = JSON.parse(raw)
    if (!parsed || !Array.isArray(parsed.projects) || !Array.isArray(parsed.tasks)) {
      return createSeedState()
    }
    return { ...createSeedState(), ...parsed }
  } catch {
    return createSeedState()
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    /* التخزين ممتلئ أو متعطّل — التطبيق يفضل شغال في الذاكرة */
  }
}

/* ---------------------------- حسابات ---------------------------- */

export function projectTasks(state, projectId) {
  return state.tasks.filter((t) => t.projectId === projectId)
}

export function computeStats(tasks) {
  const total = tasks.length
  const byStatus = STATUSES.reduce((acc, s) => {
    acc[s.id] = tasks.filter((t) => t.status === s.id).length
    return acc
  }, {})
  const overdue = tasks.filter(isOverdue).length
  const done = byStatus.done
  const progress = total ? Math.round((done / total) * 100) : 0
  return { total, byStatus, overdue, done, progress, active: total - done }
}

/** مهام آخر ٧ أيام مجمّعة بالمهام المكتملة */
export function weeklyCompletion(tasks) {
  const days = []
  for (let i = 6; i >= 0; i -= 1) {
    const iso = addDays(-i)
    const label = new Intl.DateTimeFormat('ar-EG', { weekday: 'short', numberingSystem: 'latn' }).format(
      parseISO(iso),
    )
    const count = tasks.filter(
      (t) => t.status === 'done' && t.completedAt && toISO(new Date(t.completedAt)) === iso,
    ).length
    days.push({ iso, label, count })
  }
  return days
}

export function memberWorkload(state, tasks) {
  return state.members
    .map((m) => {
      const mine = tasks.filter((t) => t.assigneeId === m.id)
      const done = mine.filter((t) => t.status === 'done').length
      return {
        member: m,
        total: mine.length,
        done,
        active: mine.length - done,
        overdue: mine.filter(isOverdue).length,
        percent: mine.length ? Math.round((done / mine.length) * 100) : 0,
      }
    })
    .filter((row) => row.total > 0)
    .sort((a, b) => b.active - a.active)
}

export function describeActivity(entry) {
  const statusLabel = (id) => STATUSES.find((s) => s.id === id)?.label ?? ''
  switch (entry.kind) {
    case 'move':
      return `نقل «${entry.taskTitle}» إلى ${statusLabel(entry.to)}`
    case 'complete':
      return `خلّص «${entry.taskTitle}»`
    case 'create':
      return `أضاف مهمة «${entry.taskTitle}»`
    case 'comment':
      return `علّق على «${entry.taskTitle}»`
    case 'subtask':
      return `أنهى «${entry.detail}» في «${entry.taskTitle}»`
    case 'update':
      return `عدّل «${entry.taskTitle}»`
    case 'delete':
      return `حذف «${entry.taskTitle}»`
    default:
      return entry.taskTitle ?? ''
  }
}

export function activityIcon(kind) {
  return (
    {
      move: 'arrow',
      complete: 'check',
      create: 'plus',
      comment: 'message',
      subtask: 'list',
      update: 'pencil',
      delete: 'trash',
    }[kind] ?? 'dot'
  )
}
