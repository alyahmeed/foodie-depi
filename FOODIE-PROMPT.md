# Foodie — برومبت توليد واجهات بديلة (Antigravity / Lovable)

> هذا الملف يحتوي على برومبت جاهز للنسخ، مع نسخة إنجليزية، وطريقة استخدامه في كل أداة.
> ارفق معه ملف `Foodie-Meeting-Plan-968bdf98.docx` إذا كانت الأداة تدعم إرفاق الملفات.

---

## 1) البرومبت الرئيسي (عربي — انسخه كما هو)

```text
أنت مصمم منتجات وواجهات (Product Designer + Frontend Engineer). صمّم لي نموذج واجهة أولي (UI prototype) لمشروع متكامل اسمه Foodie، وهو منصة طلب طعام تدعم أكثر من مطعم (Multi-Restaurant Food Ordering Platform). أرفقت لك خطة الاجتماع والمتطلبات في الملف المرفق، التزم بها ولا تخترع نطاقًا خارجها.

⚠️ المطلوب أولاً: قدّم لي 3 اتجاهات تصميم مختلفة تمامًا (Design Directions) للمنصة، مع اسم لكل اتجاه، وفكرة بصرية موجزة، ونقاط قوة/ضعف، ثم أوصِ بواحد منها وابنِ الواجهة عليه. لا تكتفِ بواجهة واحدة مكررة.

## سياق المشروع
- الهدف: منصة طلب طعام تضم عدة مطاعم؛ العميل يتصفح ويطلب، المطعم يدير المنيو والطلبات، والـ Super Admin يدير المنصة.
- الجمهور: مستخدمون عرب، لذلك الواجهة عربية بالكامل واتجاهها RTL. الخط المقترح Cairo أو Tajawal.
- الموعد/NDA: هذا MVP تجريبي للعرض، لا يوجد دفع حقيقي ولا إشعارات فورية.

## الأدوار والصلاحيات (كل دور له واجهة منفصلة)
1) Customer (العميل):
   - الصفحة الرئيسية: هيرو + بحث، تصفح المطاعم، بحث بالاسم/النوع/الوجبة، تصنيفات (برجر، بيتزا، سوشي، حلويات، مشويات، صحي)، فلاتر (الأعلى تقييمًا، الأسرع توصيلًا، توصيل مجاني فقط).
   - بطاقة المطعم: صورة، اسم، نوع المطعم، التقييم وعدد التقييمات، وقت التوصيل، رسوم التوصيل، شارة مميزة.
   - صفحة المطعم: صورة غلاف، معلومات، تبويبات (المنيو / التقييمات / المعلومات)، تصنيفات المنيو، بطاقات منتجات مع زر إضافة/+/−.
   - السلة: تعديل الكميات، حذف، المجموع الفرعي، رسوم التوصيل، الإجمالي، زر إتمام الطلب.
   - الدفع/إتمام الطلب: الاسم، الهاتف، العنوان، ملاحظات، طريقة الدفع (نقدًا / بطاقة تجريبية)، تأكيد.
   - طلباتي: قائمة الطلبات مع شريط حالة (تم الطلب ← قيد التحضير ← في الطريق ← تم التوصيل).

2) Restaurant Owner / Admin (المطعم):
   - Dashboard: إحصائيات (طلبات جديدة، مبيعات اليوم، عدد المنتجات، التقييم).
   - الطلبات الواردة: عرض الطلب، بيانات العميل والعنوان، قبول/رفض، تحديث الحالة.
   - إدارة المنيو: إضافة/تعديل/حذف منتج، السعر، الصورة، التصنيف، تفعيل/إيقاف المنتج.
   - إعدادات المطعم: الاسم، الهاتف، العنوان، ساعات العمل.

3) Super Admin:
   - Dashboard: عدد المطاعم، المستخدمون، طلبات اليوم، طلبات الانضمام المعلقة.
   - إدارة المطاعم: تفعيل/إيقاف مطعم، عرض بياناته.
   - إدارة المستخدمين: الاسم، البريد، الدور، الحالة، عدد الطلبات.
   - طلبات انضمام المطاعم: موافقة/رفض.

## قيود التقنية
- الواجهة فقط في هذه المرحلة (Frontend prototype) ببيانات وهمية (mock data) محلية، بدون Backend.
- المخرج المطلوب: ملفات React + TypeScript + Tailwind CSS قابلة للتشغيل، أو HTML/CSS/JS واحد حسب ما تفضله الأداة، مع مكونات قابلة لإعادة الاستخدام.
- بنية مقترحة: components / pages / data / types، وملف بيانات وهمي واحد.
- اجعل التنقل بين الأدوار والشاشات يعمل فعليًا (تفاعلي؛ لا تستخدم روابط ميتة).
- حالات مهمة: فارغ (empty)، تحميل (loading)، نجاح (toast/success)، أخطاء تحقق بسيطة في النماذج.
- التصميم متجاوب بالكامل: موبايل، تابلت، ديسكتوب.

## التوجيه البصري (ابدأ منه، ثم اقترح بدائل)
- شخصية دافئة وشهية: برتقالي #F97316 كلون أساسي، كريمي #FFFAF6 خلفية، نصوص داكنة #1C1917، أخضر #16A34A للحالات الإيجابية.
- بطاقات بيضاء بحواف ناعمة 20px وظلال خفيفة، صور طعام كبيرة، مساحات بيضاء سخية، أيقونات بسيطة (Lucide إن أمكن).
- خط Cairo، عناوين ثقيلة (800/900)، نصوص مساعدة رمادية.
- لا تستخدم صورًا مولّدة عشوائيًا؛ استخدم صور طعام من Unsplash أو عناصر نائبة أنيقة مع emoji كبديل.

## المخرجات المطلوبة منك بالترتيب
1. مقارنة 3 اتجاهات تصميم (كما في الأعلى).
2. اختيارك مبررًا + Design System مصغّر (الألوان، الخطوط، أنماط الأزرار والبطاقات).
3. خريطة شاشات (Sitemap) لكل دور.
4. الكود الفعلي للواجهة التفاعلية بكل الشاشات المذكورة.
5. ملاحظات قصيرة: ما الذي يمكن تأجيله من الـ MVP، وما الذي سيحتاج ربطًا بالـ Backend لاحقًا.

لا تبدأ بكتابة الكود قبل عرض الاتجاهات الثلاثة أوضحها. ابدأ.
```

---

## 2) English version (للأدوات التي تستجيب better بالإنجليزية)

```text
You are a product designer and frontend engineer. Build an initial interactive UI prototype for "Foodie", a multi-restaurant food ordering platform. I attached the meeting plan (Foodie-Meeting-Plan-968bdf98.docx) — stick to that scope and do not invent out-of-scope features.

FIRST: propose 3 genuinely different design directions (name + visual concept + pros/cons each), recommend one, then build on it. Do not just produce one generic dashboard.

Context
- Arabic-first, fully RTL interface. Use Cairo or Tajawal font.
- Demo MVP: mock/local data only, no real payments, no real-time notifications.

Roles and screens
1) Customer — home with hero + search; restaurant listing with search, categories (burgers, pizza, sushi, desserts, grills, healthy) and filters (top rated, fastest, free delivery); restaurant card (image, name, cuisine, rating, ETA, fee, badge); restaurant detail (cover, info, tabs Menu/Reviews/Info, menu categories, product cards with add/+/-); cart drawer (quantities, remove, subtotal, delivery fee, total, checkout); checkout form (name, phone, address, notes, payment method); my orders with status timeline (placed → preparing → on the way → delivered).
2) Restaurant Owner/Admin — dashboard stats (new orders, today's sales, products, rating); incoming orders with accept/reject and status updates; menu management (add/edit/delete product, price, image, category, availability); restaurant settings.
3) Super Admin — platform stats; manage restaurants (activate/suspend); manage users; review restaurant join requests (approve/reject).

Tech constraints
- Frontend-only prototype with local mock data, no backend.
- Output: React + TypeScript + Tailwind CSS runnable files (or a single self-contained HTML/CSS/JS file if the tool prefers), with reusable components.
- Suggested structure: components / pages / data / types, one mock data file.
- All navigation and interactions must actually work — no dead buttons.
- Include empty, loading, success/toast and basic form-validation states.
- Fully responsive: mobile, tablet, desktop.

Visual direction to start from (then offer alternatives)
- Warm, appetizing identity: primary orange #F97316, cream background #FFFAF6, dark ink #1C1917, positive green #16A34A.
- White cards, 20px radii, soft shadows, large food photography, generous whitespace, simple icons (Lucide if possible).
- Cairo font, heavy headings (800/900), muted grey helper text.
- Use Unsplash food images or elegant placeholders (emoji fallback), never random AI food noise.

Deliverables, in order
1. The 3 design directions comparison.
2. Your recommendation + a mini design system (colours, type, buttons, cards).
3. Sitemap per role.
4. The actual interactive code with every screen above.
5. Short notes on what can be deferred from the MVP and what will need backend wiring later.

Do not write code before showing the 3 directions. Start.
```

---

## 3) طريقة الاستخدام

### Antigravity
1. افتح Antigravity وابدأ Workspace جديدًا على مجلد المشروع.
2. الصق البرومبت (العربي أو الإنجليزي) في الـ prompt.
3. أرفق `Foodie-Meeting-Plan-968bdf98.docx` و`foodie-prototype.html` (النسخة المبدئية عندي) كمرجع — وقل له: «هذه واجهة بدائية موجودة؛ اقترح بدائل مختلفة ولا تكررها».
4. اطلب منه العمل في branch منفصل (مثلاً `design/exploration`) حتى لا يلمس ملفات الفريق.

### Lovable
1. أنشئ مشروعًا جديدًا، ثم الصق البرومبت الإنجليزي في مربع البداية.
2. إذا دعم المشروع إرفاق ملفات، أرفق خطة الاجتماع؛ وإلا الصق ملخص «سياق المشروع» و«الأدوار والشاشات» مباشرة.
3. بعد أول نتيجة، اطلب: `Give me 2 alternative visual directions for the same screens, then let me pick one`.
4. صدّر الكود (GitHub / Download) وقارنه بالبروتوتايب المحلي.

### مقارنة سريعة بعد التوليد
| المعيار | البروتوتايب المحلي | نتيجة Antigravity | نتيجة Lovable |
|---|---|---|---|
| الاتجاه البصري | برتقالي دافئ + RTL | | |
| عدد الشاشات المغطاة | 3 أدوار | | |
| التفاعلية (سلة/طلبات) | يعمل | | |
| جاهزية الكود للـ React/TS | نموذج HTML مفرد | | |
| نقاط يمكن استعارتها | | | |

---

## 4) أفكار جاهزة لطلب بدائل إضافية (بعد أول رد)

```text
أعطني نسخة بديلة بهوية بصرية مختلفة تمامًا: أخضر/أبيض نظيف، خط Tajawal، بطاقات أقل ظلالًا وأكثر اعتمادًا على الحدود (flat-minimal)، مع شريط تنقل سفلي للموبايل بدل القائمة الجانبية.
```

```text
اجعل الاتجاه الثالث "داكن وفاخر" (dark premium): خلفية #121212، أعلاه ذهبي #EAB308، صور طعام كبيرة بزاوية مائلة، وحركات انتقالية بسيطة. طبيق نفس الشاشات الثلاثة بالضبط.
```

```text
أعد تصميم رحلة العميل فقط كمشابهة لتطبيقات توصيل حديثة: شريط بحث مثبّت، بطاقات أفقية للمطاعم، وصفحة مطعم على شكل bottom sheet بدل صفحة كاملة. احتفظ بنفس المكونات والبيانات.
```

---

## 5) ملاحظات للتسليم النهائي للفريق
- اتفقوا أولًا على: الاسم النهائي، قاعدة البيانات، إطار CSS، أداة الاختبار، ومسؤول مراجعة PRs (كما في قسم 10 من خطة الاجتماع).
- أي واجهة يختارها الفريق يجب أن تُترجم إلى Design System على Figma قبل التنفيذ، تمامًا كما هو مطلوب في الخطة.
- الالتزام بـ API Contracts بين الواجهة والـ Backend إلزامي قبل ربط السلة/الطلبات.
