# مدير مهام (Kanban) — Front-End

لوحة مهام بستايل Kanban (React + Vite) جاهزة للرفع على GitHub والنشر على Vercel.

## إيه اللي موجود
- دخول بالاسم (من غير باسورد) — الاسم بيتحفظ في المتصفح.
- مشاريع في الشريط الجانبي، وكل مشروع ليه لوحة لوحده.
- 4 أعمدة: للعمل / قيد التنفيذ / مراجعة / تم، وسحب وإفلات للبطاقات بينهم.
- بطاقة المهمة: عنوان، وصف، أولوية (عالية / متوسطة / بسيط)، تاجات، تاريخ تسليم، المسؤول، ونسبة إنجاز.
- بحث، وإحصائيات: نسبة تقدم المشروع، عدد المهام، المتأخرة، المكتملة.
- رسم بياني لإنجاز الأسبوع، وعدّاد مهام لكل عضو، وسجل نشاط (مين نقل إيه وامتى).
- كل البيانات في localStorage.

## التشغيل
```
npm install
npm run dev
```
هيفتح على http://localhost:5173

## البناء
```
npm run build
npm run preview
```
الناتج في فولدر `dist`.

## ملاحظات
- Front-End بس: مفيش سيرفر ولا مستخدمين حقيقيين. لو مسحت بيانات المتصفح، المشاريع ترجع للبيانات التجريبية.

## الرفع على GitHub
1. اعمل حساب على github.com، وبعدين اضغط **New repository**.
2. اسم الريبو: `kanban-task-manager` — خليه Public — **Create repository**.
3. في صفحة الريبو اضغط **uploading an existing file**.
4. من الفولدر عندك اسحب `src` و `index.html` و `package.json` و `package-lock.json` و `vite.config.js` و `.gitignore` و `README.md`. **ماتسحبش** `node_modules` ولا `dist`. بعدين **Commit changes**.
5. أو من الـTerminal جوه فولدر المشروع:
   ```
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin https://github.com/USERNAME/kanban-task-manager.git
   git push -u origin main
   ```

## النشر على Vercel
1. افتح vercel.com واضغط **Sign up** → **Continue with GitHub**.
2. **Add New** → **Project** → اختار الريبو → **Import**.
3. Framework Preset: **Vite**. Build Command: `npm run build`. Output Directory: `dist`.
4. اضغط **Deploy**، وهيطلعلك لينك زي `kanban-task-manager.vercel.app`.
5. أي push جديد على GitHub بينشر نسخة جديدة لوحده.
