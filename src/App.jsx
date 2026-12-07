import React, { useEffect, useMemo, useState } from 'react'

const COLS = [['todo', 'للعمل'], ['doing', 'قيد التنفيذ'], ['review', 'مراجعة'], ['done', 'تم']]
const PRI = { high: ['عاجل', 'r'], mid: ['متوسط', 'y'], low: ['بسيط', 'g'] }
const TEAM = ['أحمد', 'سارة', 'محمد']
const today = () => new Date().toISOString().slice(0, 10)
const addD = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10) }
const seed = () => ({
  projects: [{ id: 'p1', name: 'تطبيق التوصيل' }, { id: 'p2', name: 'موقع الشركة' }],
  tasks: [
    { id: 't1', pid: 'p1', title: 'تصميم صفحة تسجيل الدخول', col: 'todo', pri: 'high', who: 'سارة', due: addD(3), tag: 'UI', subs: [{ t: 'Wireframe', d: false }, { t: 'تصميم نهائي', d: false }, { t: 'مراجعة', d: false }], comments: [] },
    { id: 't2', pid: 'p1', title: 'إعداد قاعدة البيانات', col: 'todo', pri: 'mid', who: 'محمد', due: addD(6), tag: 'Backend', subs: [], comments: [] },
    { id: 't3', pid: 'p1', title: 'كتابة الوثائق', col: 'todo', pri: 'low', who: 'أحمد', due: addD(10), tag: 'Docs', subs: [], comments: [] },
    { id: 't4', pid: 'p1', title: 'ربط الـAPI بالواجهة', col: 'doing', pri: 'high', who: 'أحمد', due: addD(1), tag: 'Frontend', subs: [{ t: 'إعداد axios', d: true }, { t: 'جلب المنتجات', d: true }, { t: 'معالجة الأخطاء', d: true }, { t: 'الطلبات', d: false }, { t: 'الاختبار', d: false }], comments: [{ w: 'سارة', t: 'خلصنا الـendpoints؟' }] },
    { id: 't5', pid: 'p1', title: 'صفحة المنتجات', col: 'doing', pri: 'mid', who: 'سارة', due: addD(4), tag: 'Frontend', subs: [{ t: 'القائمة', d: true }, { t: 'الفلتر', d: false }], comments: [] },
    { id: 't6', pid: 'p1', title: 'نظام الدفع', col: 'doing', pri: 'high', who: 'محمد', due: addD(-1), tag: 'Backend', subs: [], comments: [] },
    { id: 't7', pid: 'p1', title: 'نظام الإشعارات', col: 'review', pri: 'mid', who: 'أحمد', due: addD(5), tag: 'Backend', subs: [], comments: [] },
    { id: 't8', pid: 'p1', title: 'تهيئة المشروع', col: 'done', pri: 'low', who: 'محمد', due: addD(-5), tag: 'Setup', subs: [], comments: [] },
    { id: 't9', pid: 'p1', title: 'تصميم الشعار', col: 'done', pri: 'low', who: 'سارة', due: addD(-4), tag: 'UI', subs: [], comments: [] },
    { id: 't10', pid: 'p2', title: 'صفحة من نحن', col: 'todo', pri: 'mid', who: 'سارة', due: addD(7), tag: 'UI', subs: [], comments: [] },
  ],
  log: [{ w: 'أحمد', t: 'نقل "نظام الدفع" إلى قيد التنفيذ', at: Date.now() - 300000 }, { w: 'سارة', t: 'علّقت على "ربط الـAPI"', at: Date.now() - 1200000 }],
})
const load = () => { try { return JSON.parse(localStorage.getItem('kb_state')) || seed() } catch { return seed() } }
const ago = at => { const m = Math.max(1, Math.round((Date.now() - at) / 60000)); return m < 60 ? `منذ ${m} د` : `منذ ${Math.round(m / 60)} س` }
const overdue = t => t.col !== 'done' && t.due && t.due < today()

function Modal({ task, onSave, onDelete, onClose, user }) {
  const [t, setT] = useState(task); const [c, setC] = useState(''); const [s, setS] = useState('')
  const up = (k, v) => setT({ ...t, [k]: v })
  return <div className="ov" onClick={onClose}><div className="modal" onClick={e => e.stopPropagation()}>
    <h3>{task.isNew ? 'مهمة جديدة' : 'تفاصيل المهمة'}</h3>
    <label>العنوان<input autoFocus value={t.title} onChange={e => up('title', e.target.value)} /></label>
    <div className="two"><label>الأولوية<select value={t.pri} onChange={e => up('pri', e.target.value)}>{Object.entries(PRI).map(([k, v]) => <option key={k} value={k}>{v[0]}</option>)}</select></label>
      <label>المسؤول<select value={t.who} onChange={e => up('who', e.target.value)}>{TEAM.map(x => <option key={x}>{x}</option>)}</select></label></div>
    <div className="two"><label>الموعد<input type="date" value={t.due} onChange={e => up('due', e.target.value)} /></label><label>التصنيف<input value={t.tag} onChange={e => up('tag', e.target.value)} /></label></div>
    <label>الحالة<select value={t.col} onChange={e => up('col', e.target.value)}>{COLS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
    <h4>المهام الفرعية</h4>
    {t.subs.map((x, i) => <div key={i} className="sub"><label className="chk"><input type="checkbox" checked={x.d} onChange={() => up('subs', t.subs.map((y, j) => j === i ? { ...y, d: !y.d } : y))} />{x.t}</label><button className="x" onClick={() => up('subs', t.subs.filter((_, j) => j !== i))}>✕</button></div>)}
    <div className="add"><input placeholder="مهمة فرعية..." value={s} onChange={e => setS(e.target.value)} onKeyDown={e => e.key === 'Enter' && s.trim() && (up('subs', [...t.subs, { t: s.trim(), d: false }]), setS(''))} /><button className="btn" onClick={() => s.trim() && (up('subs', [...t.subs, { t: s.trim(), d: false }]), setS(''))}>+</button></div>
    {!task.isNew && <><h4>التعليقات</h4>{t.comments.map((x, i) => <div key={i} className="cm"><b>{x.w}:</b> {x.t}</div>)}
      <div className="add"><input placeholder="اكتب تعليقًا..." value={c} onChange={e => setC(e.target.value)} /><button className="btn" onClick={() => c.trim() && (up('comments', [...t.comments, { w: user, t: c.trim() }]), setC(''))}>إرسال</button></div></>}
    <div className="acts"><button className="btn primary" disabled={!t.title.trim()} onClick={() => onSave(t)}>حفظ</button><button className="btn" onClick={onClose}>إلغاء</button>{!task.isNew && <button className="btn danger" onClick={() => confirm('حذف المهمة؟') && onDelete(t.id)}>حذف</button>}</div>
  </div></div>
}

function Login({ onLogin }) {
  const [n, setN] = useState('')
  return <div className="login"><form onSubmit={e => { e.preventDefault(); n.trim() && onLogin(n.trim()) }}>
    <h1>مدير المهام</h1><p>اكتب اسمك للدخول</p><input autoFocus placeholder="الاسم" value={n} onChange={e => setN(e.target.value)} /><button className="btn primary">دخول</button></form></div>
}

export default function App() {
  const [st, setSt] = useState(load); const [user, setUser] = useState(localStorage.getItem('kb_user') || '')
  const [pid, setPid] = useState('p1'); const [q, setQ] = useState(''); const [fl, setFl] = useState('all'); const [modal, setModal] = useState(null); const [over, setOver] = useState('')
  useEffect(() => localStorage.setItem('kb_state', JSON.stringify(st)), [st])
  const log = (t, s) => ({ ...s, log: [{ w: user, t, at: Date.now() }, ...s.log].slice(0, 30) })
  if (!user) return <Login onLogin={n => { localStorage.setItem('kb_user', n); setUser(n) }} />
  const tasks = st.tasks.filter(t => t.pid === pid)
  const shown = tasks.filter(t => t.title.includes(q) && (fl === 'all' || (fl === 'mine' && t.who === user) || (fl === 'high' && t.pri === 'high') || (fl === 'late' && overdue(t)) || t.tag === fl))
  const tags = [...new Set(tasks.map(t => t.tag).filter(Boolean))]
  const done = tasks.filter(t => t.col === 'done').length, pct = tasks.length ? Math.round(done / tasks.length * 100) : 0
  const move = (id, col) => setSt(s => { const t = s.tasks.find(x => x.id === id); if (!t || t.col === col) return s; return log(`نقل "${t.title}" إلى ${COLS.find(c => c[0] === col)[1]}`, { ...s, tasks: s.tasks.map(x => x.id === id ? { ...x, col } : x) }) })
  const save = t => { const { isNew, ...r } = t; setSt(s => log(`${isNew ? 'أضاف' : 'عدّل'} "${r.title}"`, { ...s, tasks: isNew ? [...s.tasks, r] : s.tasks.map(x => x.id === r.id ? r : x) })); setModal(null) }
  const del = id => { setSt(s => ({ ...s, tasks: s.tasks.filter(x => x.id !== id) })); setModal(null) }
  const days = ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج']
  const wk = Array.from({ length: 7 }, (_, i) => 1 + ((i * 5 + done) % 6))
  return <div className="app">
    <aside className="side"><h2>مدير المهام</h2><div className="u">👤 {user}</div><small>المشاريع</small>
      {st.projects.map(p => <div key={p.id} className={'pj' + (p.id === pid ? ' a' : '')} onClick={() => setPid(p.id)}>{p.name}</div>)}
      <button className="pj add" onClick={() => { const n = prompt('اسم المشروع الجديد'); if (n) { const id = 'p' + Date.now(); setSt(s => ({ ...s, projects: [...s.projects, { id, name: n }] })); setPid(id) } }}>+ مشروع جديد</button>
      <button className="pj out" onClick={() => { localStorage.removeItem('kb_user'); setUser('') }}>تسجيل الخروج</button></aside>
    <main><div className="top"><div><h1>مشروع: {st.projects.find(p => p.id === pid)?.name}</h1><small>اسحب البطاقات بين الأعمدة</small></div>
      <div><input className="srch" placeholder="بحث..." value={q} onChange={e => setQ(e.target.value)} /><button className="btn primary" onClick={() => setModal({ id: 't' + Date.now(), pid, title: '', col: 'todo', pri: 'mid', who: user && TEAM.includes(user) ? user : TEAM[0], due: addD(3), tag: '', subs: [], comments: [], isNew: true })}>+ مهمة جديدة</button></div></div>
      <div className="fl">{[['all', 'الكل'], ['mine', 'مهامي'], ['high', 'عاجل'], ['late', 'متأخرة'], ...tags.map(x => [x, x])].map(([k, l]) => <span key={k} className={fl === k ? 'on' : ''} onClick={() => setFl(k)}>{l}</span>)}</div>
      <div className="stats"><div><b>{tasks.length}</b>كل المهام</div><div><b>{tasks.filter(t => t.col === 'doing').length}</b>قيد التنفيذ</div><div><b>{done}</b>مكتملة</div><div><b>{tasks.filter(overdue).length}</b>متأخرة</div><div><b>{pct}%</b>تقدم المشروع</div></div>
      <div className="body"><div className="board">{COLS.map(([k, l]) => <div key={k} className={'col' + (over === k ? ' over' : '')} onDragOver={e => { e.preventDefault(); setOver(k) }} onDragLeave={() => setOver('')} onDrop={e => { move(e.dataTransfer.getData('id'), k); setOver('') }}>
        <h3>{l}<span>{shown.filter(t => t.col === k).length}</span></h3>
        {shown.filter(t => t.col === k).map(t => { const sd = t.subs.filter(x => x.d).length; return <div key={t.id} className="card" draggable onDragStart={e => e.dataTransfer.setData('id', t.id)} onClick={() => setModal(t)}>
          <p>{t.title}</p><span className={'tag ' + PRI[t.pri][1]}>{PRI[t.pri][0]}</span> {t.tag && <span className="tag b">{t.tag}</span>} {overdue(t) && <span className="tag r">متأخرة</span>}
          {t.subs.length > 0 && <div className="pb"><i style={{ width: sd / t.subs.length * 100 + '%' }} /></div>}
          <div className="meta"><span>{t.due}{t.subs.length ? ` · ${sd}/${t.subs.length}` : ''}{t.comments.length ? ` · 💬${t.comments.length}` : ''}</span><span className="av">{t.who[0]}</span></div></div> })}
      </div>)}</div>
        <div className="act"><div className="box"><h4>نشاط الفريق</h4>{st.log.slice(0, 5).map((x, i) => <div key={i} className="ev"><i>{x.w[0]}</i><span>{x.w} {x.t}<br /><small>{ago(x.at)}</small></span></div>)}</div>
          <div className="box"><h4>إنجاز الأسبوع</h4><div className="bars">{wk.map((h, i) => <div key={i}><i style={{ height: h * 14 + '%' }} /><small>{days[i]}</small></div>)}</div></div>
          <div className="box"><h4>الفريق</h4>{TEAM.map(n => <div key={n} className="wl"><span>{n}</span><span>{tasks.filter(t => t.who === n && t.col !== 'done').length} مهام</span></div>)}</div></div></div></main>
    {modal && <Modal task={modal} user={user} onSave={save} onDelete={del} onClose={() => setModal(null)} />}
  </div>
}
