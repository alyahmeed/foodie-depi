# Foodie — منصة ذكية لطلب الطعام وإدارة سلاسل المطاعم (DEPI React Track)

مشروع تخرج ضمن مبادرة **رواد مصر الرقمية (DEPI) — مسار React**.

النسخة الحالية **Full-Stack**: واجهة React عربية بالكامل RTL، متصلة بـ **Node.js / Express / MongoDB** مع مصادقة JWT وصلاحيات منفصلة للأدوار الثلاثة.

## 🚀 التشغيل السريع

### 1) المتطلبات

- Node.js 20+
- MongoDB 7+ (اختياري — يوجد Fallback في الذاكرة)

### 2) تشغيل الـ API

```bash
cd foodie-server
npm install
copy .env.example .env      # على macOS/Linux: cp .env.example .env
npm run dev
```

يعمل الـ API على `http://localhost:4000`، وفحص الحالة على:

```text
http://localhost:4000/api/health
```

> لو MongoDB غير متاح، السيرفر يشتغل تلقائيًا بتخزين مؤقت في الذاكرة بدل ما يقف.

### 3) تشغيل الواجهة

```bash
cd foodie-app
npm install
npm run dev
```

افتح `http://localhost:5173`. الواجهة بتوجّه طلبات `/api` تلقائيًا للـ API أثناء التطوير.

## 👥 حسابات الديمو

| الدور | البريد | كلمة المرور |
| --- | --- | --- |
| عميل | `user@foodie.eg` | `User@2026` |
| مدير مطعم | `admin@foodie.eg` | `Admin@2026` |
| صاحب السلسلة / Super Admin | `super@foodie.eg` | `Super@2026` |
| مندوب توصيل | `courier@foodie.eg` | `Courier@2026` |
| مندوب توصيل 2 | `courier2@foodie.eg` | `Courier@2026` |

يوجد دخول سريع بضغطة واحدة من صفحة `/login`، وتبديل سريع للأدوار من الشريط العلوي.

### إعادة زرع بيانات الديمو

```bash
cd foodie-server
npm run seed:reset
```

> هذا الأمر **يحذف كل البيانات الحالية** في قاعدة `foodie` ثم يعيد زرع المطاعم والمنيو والطلبات وطلبات الانضمام.

## 🧱 التقنيات

| الطبقة | التقنية |
| --- | --- |
| الواجهة | Vite + React 19 + TypeScript + Tailwind CSS + React Router |
| الحالة | Context API (Auth / Data / Cart / Toast) |
| السيرفر | Node.js + Express 5 + TypeScript |
| قاعدة البيانات | MongoDB + Mongoose |
| المصادقة | JWT + bcryptjs |
| التخزين الاحتياطي | In-Memory Store عند تعذّر MongoDB |

## 🎯 نطاق المشروع

| الدور | أهم الصلاحيات |
| --- | --- |
| **العميل** | تصفح المطاعم والبحث والفلترة، منيو وتقييمات، سلة، إتمام طلب، تتبع الطلبات |
| **مدير المطعم** | إدارة الطلبات وتحديث حالتها، المنيو (إضافة/تعديل/إيقاف)، الفروع، الإعدادات |
| **صاحب السلسلة (Super Admin)** | إدارة المطاعم (تفعيل/إيقاف)، المستخدمون، المناديب، طلبات الانضمام، مؤشرات المنصة |
| **مندوب التوصيل** | استلام الطلبات الجاهزة، محاكاة الرحلة (GPS)، تسليم بكود العميل، الأرباح والسجل والتقييم |

## 🛵 خدمة التوصيل

دورة الطلب الكاملة:

```text
new → preparing → readyForPickup → onway → delivered
 (المطعم يقبل)  (المطعم يجهّز)  (مندوب يستلم)  (تسليم بكود العميل)
```

- **تطبيق المندوب** (`/courier`): حالة متاح/غير متاح، طلبات جاهزة للاستلام مع ربح كل طلب، طلب واحد نشط في نفس الوقت، محاكاة GPS، الاعتذار عن الطلب، سجل وأرباح اليوم.
- **كود التسليم (OTP):** كل طلب له كود من 4 أرقام يظهر للعميل فقط، والمندوب لازم يدخله علشان يقفل الطلب.
- **تتبع الطلب** (`/track/:id`): خريطة حيّة بموقع المندوب، الوقت المتوقع للوصول، تايم لاين المراحل، الاتصال بالمندوب، وتحديث تلقائي كل 4 ثوانٍ.
- **تقييم التوصيل:** العميل يقيّم المندوب (1–5 نجوم + تعليق) بعد الاستلام.
- **أسطول التوصيل** (`/admin/couriers`): حالة كل مندوب، التقدم الحالي، عدد التوصيلات، التقييم والمستحقات.

## 🔌 أهم مسارات الـ API

| المسار | الوظيفة |
| --- | --- |
| `POST /api/auth/register` | تسجيل عميل جديد |
| `POST /api/auth/login` | تسجيل الدخول وإرجاع JWT |
| `GET /api/auth/me` | بيانات المستخدم الحالي |
| `GET /api/restaurants` | المطاعم النشطة |
| `GET /api/menu?restaurantId=r1` | منيو مطعم |
| `POST /api/orders` | إنشاء طلب |
| `GET /api/orders` | طلبات المستخدم حسب دوره |
| `PATCH /api/orders/:id/status` | تحديث حالة الطلب (المطعم: new → preparing → readyForPickup) |
| `GET /api/orders/:id/track` | بيانات تتبع الطلب (عامة برقم الطلب، والبيانات الشخصية لصاحبه فقط) |
| `POST /api/orders/:id/rate` | تقييم التوصيل (العميل) |
| `GET /api/orders/available` | الطلبات الجاهزة للاستلام (المندوب) |
| `GET /api/orders/mine` | طلبات المندوب الحالية والسابقة |
| `POST /api/orders/:id/claim` | استلام طلب (المندوب) |
| `POST /api/orders/:id/location` | تحديث تقدّم/موقع المندوب |
| `POST /api/orders/:id/deliver` | تأكيد التسليم بكود العميل |
| `POST /api/orders/:id/release` | الاعتذار عن طلب وإرجاعه للقائمة |
| `GET /api/couriers` | المناديب وإحصائياتهم (Super Admin) |
| `GET /api/users` | المستخدمون (Super Admin) |
| `GET /api/join-requests` | طلبات الانضمام (Super Admin) |
| `POST /api/join-requests` | إرسال طلب انضمام مطعم جديد |

التفاصيل الكاملة في [`foodie-server/README.md`](foodie-server/README.md).

## 📁 بنية المستودع

```text
foodie-app/       واجهة React + TypeScript
foodie-server/    API بـ Express + MongoDB
foodie-ui/        شاشات HTML للنسخة الأولى (مرجع بصري)
docs/             مستندات التصميم والاجتماع
vercel.json       إعداد نشر الواجهة على Vercel
```

## 🧪 البناء والاختبار

```bash
# الواجهة
cd foodie-app
npm run build

# السيرفر
cd foodie-server
npm run build
npm test
```

## ☁️ النشر

### خيار 1 — خدمة واحدة (الأسهل)

1. ابنِ الواجهة: `cd foodie-app && npm run build`
2. شغّل السيرفر: `cd foodie-server && npm run build && npm start`

السيرفر يخدم `foodie-app/dist` تلقائيًا لو موجود، وبالتالي الواجهة والـ API على نفس الدومين.

### خيار 2 — Vercel (الواجهة + الـ API معًا) ✅ المستخدم حاليًا

- الموقع: https://foodie-app-topaz.vercel.app — أي push على `main` يعمل deploy تلقائي.
- **Root Directory** في إعدادات المشروع = جذر الريبو (فاضي)، علشان Vercel يقرأ `vercel.json` و`api/`.
- الواجهة تُبنى من `foodie-app`، والـ API (Express) يعمل كـ Vercel Function من `api/index.ts` تحت `/api`.
- متغيرات البيئة (Settings → Environment Variables):
  - `JWT_SECRET` — نص عشوائي طويل (إلزامي للإنتاج).
  - `MONGODB_URI` — رابط MongoDB Atlas. بدونه يعمل الـ API بتخزين مؤقت في الذاكرة وتُمسح البيانات مع كل تشغيل جديد.

### خيار 3 — نشر منفصل

- **الواجهة:** Vercel / Netlify، واضبط `VITE_API_BASE=https://your-api.example.com/api` قبل البناء.
- **الـ API:** Render / Railway / VPS، واضبط `MONGODB_URI` و`JWT_SECRET` و`CLIENT_ORIGIN`.

ملف `vercel.json` في الجذر يجهّز بناء الواجهة من `foodie-app`.

## 🔗 نسخة HTML السابقة (مرجع بصري)

- **الموقع التفاعلي:** https://alyahmeed.github.io/foodie-depi/
- **صفحة التسجيل والدخول:** https://alyahmeed.github.io/foodie-depi/05-auth-login-register.html
- **لوحة مدير المطعم:** https://alyahmeed.github.io/foodie-depi/06-restaurant-dashboard.html
- **لوحة السوبر أدمن:** https://alyahmeed.github.io/foodie-depi/08-super-admin-overview.html
- **معرض الشاشات:** https://alyahmeed.github.io/foodie-depi/screens-gallery.html

## 🛣️ الخطوات التالية

1. رفع الصور الحقيقية للمطاعم والأصناف (Cloudinary / S3).
2. بوابات دفع حقيقية بدل الدفع التجريبي.
3. إشعارات لحظية للطلبات (WebSocket / Push).
4. اختبارات E2E ووحدات أوسع للـ API.
