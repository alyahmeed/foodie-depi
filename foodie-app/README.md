# Foodie — React + TypeScript

واجهة Foodie مبنية بـ **Vite + React 19 + TypeScript + Tailwind CSS**، عربية بالكامل و RTL، وتغطي الأدوار الثلاثة: العميل، مدير المطعم، وصاحب السلسلة (Super Admin).

الواجهة متصلة الآن بـ **Foodie API** (Express + MongoDB)، مع Fallback محلي حتى تظل تجربة الديمو قابلة للعرض لو الـ API غير متاح.

## التشغيل

### 1) شغّل الـ API أولًا

```bash
cd ../foodie-server
npm install
npm run dev
```

### 2) شغّل الواجهة

```bash
cd foodie-app
npm install
npm run dev
```

افتح `http://localhost:5173`. Vite بيوجّه `/api` إلى `http://127.0.0.1:4000` أثناء التطوير.

## إعدادات البيئة

انسخ `.env.example` إلى `.env` لو محتاج تغيّر العناوين:

| المتغير | الوصف | الافتراضي |
| --- | --- | --- |
| `VITE_API_BASE` | عنوان الـ API الكامل في الإنتاج | `/api` |
| `VITE_PROXY_TARGET` | عنوان الـ API أثناء التطوير | `http://127.0.0.1:4000` |

في النشر المنفصل (واجهة على Vercel و API على سيرفر آخر):

```env
VITE_API_BASE=https://foodie-api.example.com/api
```

## حسابات الديمو

| الدور | البريد | كلمة المرور |
| --- | --- | --- |
| عميل | `user@foodie.eg` | `User@2026` |
| مدير مطعم | `admin@foodie.eg` | `Admin@2026` |
| صاحب السلسلة | `super@foodie.eg` | `Super@2026` |

يوجد أيضًا دخول سريع بضغطة واحدة من صفحة `/login`، وتبديل سريع للأدوار من الشريط العلوي.

## الشاشات

- **العميل:** الرئيسية والبحث والفلترة، تفاصيل المطعم والمنيو والتقييمات، سلة جانبية، إتمام الطلب، طلباتي مع تتبع الحالة، وصفحة «انضم كمطعم».
- **مدير المطعم:** نظرة عامة وإحصائيات، إدارة الطلبات وتحديث حالتها، إدارة المنيو (إضافة/تعديل/إيقاف)، الفروع، الإعدادات والهوية البصرية.
- **Super Admin:** نظرة عامة على المنصة، إدارة المطاعم (تفعيل/إيقاف)، المستخدمون، طلبات الانضمام (موافقة/رفض).

## طبقة البيانات

```text
src/lib/api.ts          عميل API + تخزين JWT + أنواع الطلبات
src/context/AuthContext.tsx   Login / Register / Quick login / Me
src/context/DataContext.tsx   المطاعم / المنيو / الطلبات / المستخدمون / طلبات الانضمام
```

- تسجيل الدخول والجلسة عبر JWT محفوظ في `localStorage`.
- البيانات الأساسية تُحمّل من الـ API، وأي تعديل (طلب جديد، حالة طلب، صنف، اعتماد مطعم) يتبعت للسيرفر.
- عند تعذّر الوصول للسيرفر، الواجهة تعرض بيانات ديمو محلية بدل شاشة فارغة.
- `localStorage` بيُستخدم كـ Cache/Fallback، وليس كمصدر الحقيقة عند توفر الـ API.

## البنية

```text
src/
  components/   مكونات مشتركة (TopBar, CartDrawer, Layouts, Modal...)
  context/      Auth / Cart / Data / Toast
  data/         بيانات ديمو احتياطية
  lib/          api.ts + أدوات مساعدة
  pages/        صفحات العميل والمطعم والإدارة
```

## البناء والنشر

```bash
npm run build        # بناء عادي (Vercel / أي استضافة)
npm run build:gh     # بناء لـ GitHub Pages على /foodie-depi/
```

- **Vercel:** اجعل Root Directory = `foodie-app`، والإطار Vite. ملف `vercel.json` يتكفل بإعادة توجيه مسارات SPA.
- **خدمة واحدة:** ابنِ الواجهة ثم شغّل `foodie-server` — السيرفر يخدم `foodie-app/dist` تلقائيًا.
- **GitHub Pages:** شغّل `npm run build:gh` ثم انشر محتويات `foodie-app/dist`. سكربت ما بعد البناء ينسخ `index.html` إلى `404.html` لدعم مسارات React Router.
