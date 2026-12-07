import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, Columns3, HardDrive, LayoutGrid, ShieldCheck, Sparkles } from 'lucide-react'
import { Brand } from '@/components/brand'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const FEATURES = [
  { icon: Columns3, title: 'لوحة كانبان بأربع مراحل', text: 'اسحب البطاقة بين الأعمدة، أو انقلها من قائمة البطاقة على الموبايل.' },
  { icon: HardDrive, title: 'حفظ تلقائي على جهازك', text: 'مفيش سيرفر ولا حساب — كل تغيير بيتحفظ في المتصفح على طول.' },
  { icon: ShieldCheck, title: 'عربي بالكامل من اليمين للشمال', text: 'واجهة وتواريخ ونصوص عربية، بخط Cairo مضمّن في المشروع.' },
]

function MiniBoard() {
  const columns = [
    {
      title: 'للعمل',
      tone: 'bg-slate-400',
      cards: [
        { title: 'تصميم صفحة المنتج', tone: 'bg-amber-400' },
        { title: 'نصوص الصفحة الرئيسية', tone: 'bg-sky-400' },
      ],
    },
    {
      title: 'قيد التنفيذ',
      tone: 'bg-indigo-500',
      cards: [
        { title: 'ربط السلة بالـAPI', tone: 'bg-rose-400' },
        { title: 'اختبار رحلة الشراء', tone: 'bg-sky-400' },
      ],
    },
    {
      title: 'تم',
      tone: 'bg-emerald-500',
      cards: [
        { title: 'صفحة تسجيل الدخول', tone: 'bg-slate-400' },
        { title: 'شعار المتجر', tone: 'bg-emerald-400' },
      ],
    },
  ]

  return (
    <div className="relative w-full max-w-xl">
      <div className="absolute -inset-6 rounded-[2rem] bg-primary/10 blur-2xl" aria-hidden="true" />
      <div className="relative rounded-2xl border border-border/70 bg-card/95 p-4 shadow-2xl backdrop-blur">
        <div className="mb-3 flex items-center justify-between px-1.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-rose-400" />
            <span className="size-2 rounded-full bg-amber-400" />
            <span className="size-2 rounded-full bg-emerald-400" />
          </div>
          <span className="text-[10px] font-semibold text-muted-foreground">متجر السفير</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {columns.map((col, i) => (
            <div key={col.title} className="rounded-xl bg-muted/70 p-2">
              <div className="mb-1.5 flex items-center gap-1 px-0.5">
                <span className={`size-1.5 rounded-full ${col.tone}`} />
                <span className="text-[10px] font-bold text-muted-foreground">{col.title}</span>
              </div>
              <div className="space-y-1.5">
                {col.cards.map((card, j) => (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.08 + j * 0.05, duration: 0.35 }}
                    className="rounded-lg border border-border/70 bg-card p-2 shadow-sm"
                  >
                    <div className="mb-1 flex items-center gap-1">
                      <span className={`size-1.5 rounded-full ${card.tone}`} />
                      <span className="h-1 w-6 rounded-full bg-muted" />
                    </div>
                    <p className="text-[10px] leading-5 font-semibold">{card.title}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        className="absolute -bottom-7 -start-3 flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 shadow-lg"
      >
        <span className="inline-flex size-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
          <LayoutGrid className="size-3.5" />
        </span>
        <div className="leading-tight">
          <p className="text-[11px] font-bold">74% من المشروع خلص</p>
          <p className="text-[9px] text-muted-foreground">آخر تحديث قبل دقيقة</p>
        </div>
      </motion.div>
    </div>
  )
}

export function Welcome({ onEnter, suggestions }) {
  const [name, setName] = useState('')

  const submit = (event) => {
    event.preventDefault()
    const trimmed = name.trim()
    if (trimmed.length < 2) return
    onEnter(trimmed)
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background nav:flex-row">
      {/* لوحة الدخول */}
      <div className="flex w-full flex-col justify-center px-5 py-10 nav:w-[54%] nav:px-16 nav:py-14">
        <div className="mx-auto w-full max-w-md">
          <Brand />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-10"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
              <Sparkles className="size-3.5 text-primary" />
              نسخة تجريبية كاملة — من غير تسجيل
            </span>
            <h1 className="mt-4 text-[26px] leading-tight font-extrabold tracking-tight nav:text-[34px]">
              نظّم شغل الفريق
              <br />
              في لوحة واحدة واضحة
            </h1>
            <p className="mt-3 max-w-sm text-sm leading-7 text-muted-foreground">
              اكتب اسمك وابدأ على طول. هتلاقي مشاريع جاهزة بمهام حقيقية تقدر تعدّل فيها، وتضيف مشاريعك
              الخاصة.
            </p>

            <form onSubmit={submit} className="mt-8 space-y-3">
              <div className="space-y-2">
                <Label htmlFor="name">اسمك</Label>
                <Input
                  id="name"
                  autoFocus
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: كريم محمد"
                  className="h-12 text-base"
                  autoComplete="name"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100"
                disabled={name.trim().length < 2}
              >
                ادخل على مساحتك
                <ArrowLeft className="size-4" />
              </Button>
            </form>

            {suggestions.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold text-muted-foreground">أو ادخل باسم عضو من الفريق:</span>
                {suggestions.map((member) => (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => setName(member.name)}
                    className="rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-foreground transition hover:border-primary/40 hover:bg-accent"
                  >
                    {member.name}
                  </button>
                ))}
              </div>
            )}

            <p className="mt-6 flex items-center gap-1.5 text-[11px] leading-5 text-muted-foreground">
              <ShieldCheck className="size-3.5 shrink-0" />
              بياناتك بتتخزن في المتصفح على جهازك بس. لو مسحت بيانات الموقع، المشاريع ترجع لبياناتها التجريبية.
            </p>
          </motion.div>

          <div className="mt-10 space-y-4 border-t border-border pt-6 nav:mt-12">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="flex gap-3">
                <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                  <feature.icon className="size-4" />
                </span>
                <div>
                  <p className="text-[13px] font-bold">{feature.title}</p>
                  <p className="text-[12px] leading-6 text-muted-foreground">{feature.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* المعاينة */}
      <div className="relative hidden flex-1 items-center justify-center overflow-hidden border-s border-border bg-gradient-to-tl from-primary/10 via-muted/40 to-muted/20 nav:flex">
        <div className="absolute inset-0 grid-pattern opacity-60" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-tl from-background/80 via-transparent to-primary/5" aria-hidden="true" />
        <div className="relative flex w-full justify-center px-10 py-16">
          <MiniBoard />
        </div>
      </div>
    </div>
  )
}
