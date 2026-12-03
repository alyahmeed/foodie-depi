# Foodie API — Express + MongoDB

الـ Backend الخاص بمنصة Foodie: مصادقة JWT، مطاعم ومنيو، طلبات، مستخدمون، وطلبات انضمام المطاعم، مع صلاحيات منفصلة لكل دور.

## التقنيات

- Node.js + Express 5
- TypeScript (NodeNext)
- MongoDB + Mongoose 9
- JWT + bcryptjs
- In-Memory Store كـ Fallback تلقائي لو MongoDB غير متاح

## التشغيل

```bash
cd foodie-server
npm install
copy .env.example .env      # على macOS/Linux: cp .env.example .env
npm run dev
```

- الـ API: `http://localhost:4000/api`
- فحص الحالة: `http://localhost:4000/api/health`

### تشغيل MongoDB محليًا (Windows)

لو MongoDB مش مسجّل كـ Service، شغّله يدويًا:

```powershell
& 'C:\Program Files\MongoDB\Server\9.0\bin\mongod.exe' `
  --dbpath 'C:\data\foodie' `
  --bind_ip 127.0.0.1 `
  --port 27017
```

### Fallback في الذاكرة

لو الاتصال بـ MongoDB فشل، السيرفر يكمّل تشغيل عادي على بيانات Seed داخل الذاكرة. البيانات في هذه الحالة بتضيع مع إعادة تشغيل السيرفر، والـ health بيرجّع:

```json
{ "ok": true, "store": "memory" }
```

## أوامر npm

| الأمر | الوظيفة |
| --- | --- |
| `npm run dev` | تشغيل التطوير مع إعادة التحميل التلقائي |
| `npm run build` | ترجمة TypeScript إلى `dist/` |
| `npm start` | تشغيل النسخة المبنية |
| `npm run seed` | التأكد من وجود بيانات الديمو (بدون حذف) |
| `npm run seed:reset` | **حذف كل البيانات** وإعادة زرع بيانات الديمو |
| `npm test` | Smoke test لدورة تسجيل الدخول والمنيو والطلب |

> `seed:reset` بيحذف المطاعم والمنيو والطلبات والمستخدمين وطلبات الانضمام الحالية. استخدمه فقط في بيئة الديمو.

## متغيرات البيئة

| المتغير | الافتراضي | الوصف |
| --- | --- | --- |
| `PORT` | `4000` | منفذ السيرفر |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/foodie` | رابط MongoDB |
| `JWT_SECRET` | قيمة تطوير | **غيّره في الإنتاج** |
| `CLIENT_ORIGIN` | `http://localhost:5173,http://127.0.0.1:5173` | أصول الواجهة المسموحة في CORS |
| `CLIENT_DIST` | `../foodie-app/dist` | مسار build الواجهة لو السيرفر هيخدمها |

## حسابات الديمو

| الدور | البريد | كلمة المرور |
| --- | --- | --- |
| عميل | `user@foodie.eg` | `User@2026` |
| مدير مطعم | `admin@foodie.eg` | `Admin@2026` |
| Super Admin | `super@foodie.eg` | `Super@2026` |

## API

كل المسارات تحت `/api`.

### المصادقة

| Method | Path | الصلاحية | الوصف |
| --- | --- | --- | --- |
| `POST` | `/auth/register` | عام | تسجيل عميل جديد |
| `POST` | `/auth/login` | عام | تسجيل الدخول وإرجاع `token` |
| `GET` | `/auth/me` | Bearer token | بيانات المستخدم الحالي |

مثال تسجيل الدخول:

```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@foodie.eg","password":"User@2026"}'
```

استخدم الـ Token في الطلبات المحمية:

```text
Authorization: Bearer <token>
```

### المطاعم والمنيو

| Method | Path | الصلاحية | الوصف |
| --- | --- | --- | --- |
| `GET` | `/restaurants` | عام | المطاعم النشطة |
| `GET` | `/restaurants?all=true` | Super Admin | كل المطاعم بما فيها الموقوفة |
| `GET` | `/restaurants/:id` | عام | تفاصيل مطعم |
| `PATCH` | `/restaurants/:id/status` | Super Admin | تفعيل/إيقاف مطعم |
| `GET` | `/menu?restaurantId=r1` | عام | منيو مطعم (أو كل المنيو بدون فلتر) |
| `POST` | `/menu` | مدير مطعم / Super Admin | إضافة صنف |
| `PATCH` | `/menu/:id` | مدير مطعم / Super Admin | تعديل صنف أو تغيير `available` |

مدير المطعم لا يستطيع تعديل منيو مطعم آخر — السيرفر بيرجّع `403`.

### الطلبات

| Method | Path | الصلاحية | الوصف |
| --- | --- | --- | --- |
| `POST` | `/orders` | عام | إنشاء طلب جديد |
| `GET` | `/orders` | Bearer token | العميل يرى طلباته، المطعم يرى طلباته، الأدمن يرى الكل |
| `PATCH` | `/orders/:id/status` | مدير مطعم / Super Admin | تغيير حالة الطلب |

الحالات المدعومة: `new`, `preparing`, `onway`, `delivered`, `rejected`.

### الإدارة وطلبات الانضمام

| Method | Path | الصلاحية | الوصف |
| --- | --- | --- | --- |
| `GET` | `/users` | Super Admin | المستخدمون مع عدد طلبات كل عميل |
| `GET` | `/join-requests` | Super Admin | طلبات الانضمام المعلّقة |
| `POST` | `/join-requests` | عام | إرسال طلب انضمام مطعم |
| `POST` | `/join-requests/:id/approve` | Super Admin | اعتماد الطلب وإنشاء مطعم |
| `POST` | `/join-requests/:id/reject` | Super Admin | رفض الطلب |

مثال طلب انضمام:

```bash
curl -X POST http://localhost:4000/api/join-requests \
  -H "Content-Type: application/json" \
  -d '{"name":"مطعم الواحة","owner":"هدى كمال","type":"مشويات • شاورما","phone":"01099887766"}'
```

## خدمة الواجهة من نفس السيرفر

لو `foodie-app/dist` موجود، السيرفر بيخدمه تلقائيًا مع دعم SPA Routing:

```bash
cd foodie-app
npm run build

cd ../foodie-server
npm run build
npm start
```

ثم افتح `http://localhost:4000`.

## ملاحظات أمان

- غيّر `JWT_SECRET` قبل النشر.
- اضبط `CLIENT_ORIGIN` على دومين الواجهة الفعلي.
- لا ترفع `.env` على Git — موجود في `.gitignore`.
- `npm run seed:reset` أداة ديمو فقط، ومش من المفروض تتاح في الإنتاج.
