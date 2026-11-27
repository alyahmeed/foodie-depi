# برومبتات Google Stitch لتصميم واجهات Foodie (UI/UX)

> **أفضل طريقة استخدام في Google Stitch (`stitch.withgoogle.com`):**
> 1. ارفع ملف `DESIGN.md` الموجود بجانب هذا الملف (أو الصق محتواه في تعليمات المشروع / Project Instructions) لتثبيت الألوان والخط (`Cairo`) والاتجاه (`RTL`) والحواف (`20px`).
> 2. لا تطلب كل الشاشات الـ 10 في رسالة واحدة؛ قسّمها إلى **3–4 دفعات (Batches)** كما هو منظم بالأسفل حتى لا يتشتت التصميم وتخرج كل الشاشات بنفس الهوية.
> 3. للتعديلات بعد التوليد: اطلب تعديلًا واحدًا فقط في كل رسالة (مثلاً تغيير لون زر أو تحريك فلتر).

---

## الخيار 1: البرومبت السريع الموحد (إذا أردت البدء بواجهة العميل الرئيسية فورًا)

```text
Design a responsive Arabic RTL web & mobile UI for "Foodie", a modern multi-restaurant & restaurant-chain food ordering platform (Cairo font, dir="rtl", primary orange #F97316, warm cream background #FFFAF6, white cards with 20px rounded corners and soft shadows, dark charcoal text #1C1917, green #16A34A for positive states, indigo #4F46E5 for branch/admin badges).

Create 3 connected screens in Arabic RTL:
1. Customer Home & Discovery (Desktop 1440px + Mobile):
   - Top sticky RTL navbar: "Foodie" brand logo on right, navigation links ("الرئيسية"، "طلباتي"), cart icon button with orange badge counter ("2"), and user/login button on left.
   - Warm appetizing hero banner with headline "اطلب طعامك المفضل في دقائق" and an integrated instant search bar ("ابحث عن مطعم، نوع أكل، أو وجبة...").
   - Horizontal 6 category pills with food icons: "برجر"، "بيتزا"، "سوشي"، "حلويات"، "مشويات"، "صحي".
   - 3 smart filter chips: "الأعلى تقييمًا"، "الأسرع توصيلًا"، "توصيل مجاني فقط".
   - 3-column grid of restaurant cards: large appetizing cover food photo, "مميز" badge, branch count pill ("3 فروع"), restaurant name, cuisine type, star rating ("4.8 ★"), delivery ETA ("25 دقيقة"), and delivery fee ("توصيل مجاني" in green or "15 ج.م").

2. Restaurant Detail & Branch Selector Screen:
   - Wide restaurant cover image with overlaid logo and info ("برجر ستيشن"، rating, ETA, working hours).
   - Prominent Branch Selector dropdown card highlighted in indigo #4F46E5: "اختر الفرع: فرع المعادي ▾" with green status badge "مفتوح الآن".
   - 3 clean RTL tabs: "المنيو" (active orange underline), "التقييمات", "المعلومات".
   - Menu category pills and 2-column dish cards with square food photo, dish title, short ingredients line, price ("145 ج.م"), and orange "+ إضافة" button or active "+ / 2 / −" quantity stepper.
   - Floating bottom/side summary bar: "عرض السلة (2) • 290 ج.م".

3. Slide-Over Cart Drawer & Checkout Screen:
   - RTL slide-over Cart Drawer with single-restaurant protection notice ("يمكنك الطلب من مطعم واحد فقط في كل طلب"), cart items with "+ / −" and delete icon, subtotal, delivery fee, total, and "إتمام الطلب" primary orange button.
   - Clean 2-column Checkout screen: delivery form ("الاسم الكامل"، "رقم الهاتف"، "العنوان بالتفصيل"، "الفرع الأقرب"، "ملاحظات للمطعم") + payment radio cards ("نقدًا عند الاستلام" / "بطاقة تجريبية") + sticky Order Summary card on the left.

Keep all Arabic labels crisp, properly aligned RTL, generous whitespace, Lucide-style outline icons, no text overlap.
```

---

## الخيار 2: التقسيم الاحترافي على 4 دفعات (الأفضل لبناء Design System كامل بدون تشتت)

### الدفعة 1: استكمال شاشات العميل — تتبع الطلبات + المصادقة (Customer Orders & Auth)
> *(استخدم هذا البرومبت بعد نجاح الدفعة الأساسية بالأعلى في نفس مشروع Stitch)*

```text
Continuing the exact Foodie Arabic RTL design system (Cairo font, #F97316 primary, #FFFAF6 background, 20px white cards), design 2 additional screens:

1. My Orders & Live Order Tracking ("طلباتي"):
   - List of active and past orders cards. Each card shows restaurant logo & name, selected branch pill ("فرع مدينة نصر"), order ID ("#1042"), item summary, and total price.
   - Prominent RTL 4-step progress tracker reading right-to-left:
     "تم الطلب" (completed green) ← "قيد التحضير" (active glowing orange) ← "في الطريق" ← "تم التوصيل".
   - Include a clean Empty State card variant ("لا توجد طلبات حتى الآن" with an orange "تصفح المطاعم" button).

2. Auth Screens (Login & Register):
   - Centered split-card layout on #FFFAF6: left/right visual food brand panel in dark charcoal #1C1917 with orange accents, and clean RTL form ("تسجيل الدخول" / "إنشاء حساب") with email, password, role selector pill ("عميل" / "صاحب مطعم"), inline validation error example, and loading state button.
```

---

### الدفعة 2: لوحة تحكم المطعم والسلسلة (Restaurant Admin Dashboard — 3 Screens)

```text
Using the exact Foodie Arabic RTL design system (Cairo font, #FFFAF6 canvas, #1C1917 RTL right-hand sidebar, #F97316 primary, #16A34A accept/success, #DC2626 reject/danger, 20px white cards), design 3 web dashboard screens (1440px) for the Restaurant / Chain Admin role:

1. Restaurant Dashboard & Incoming Orders ("لوحة التحكم والطلبات الواردة"):
   - Fixed right-hand dark sidebar (#1C1917) with restaurant logo and nav links: "الطلبات الواردة" (active orange), "إدارة المنيو"، "الفروع والإعدادات".
   - Top row of 4 KPI metric cards with icons: "طلبات جديدة (14)"، "مبيعات اليوم (8,450 ج.م)"، "عدد المنتجات (32)"، "التقييم العام (4.9 ★)".
   - Incoming Orders table/cards showing order ID, customer name & phone, address, selected branch badge ("فرع المعادي"), ordered items, total, green "قبول" + red "رفض" action buttons for new orders, and a status stepper dropdown ("قيد التحضير ▾") for active orders.

2. Menu Management CRUD ("إدارة المنيو"):
   - Top bar with search input, category filter pills, and orange "+ إضافة وجبة جديدة" primary button.
   - Grid/table of menu items showing food photo, dish name, category badge, price, an interactive availability toggle switch ("متاح" green / "غير متاح" gray), and Edit/Delete icon buttons.
   - Include a clean overlay Modal preview for "إضافة / تعديل وجبة" (dish name, price, category select, image URL preview, availability toggle).

3. Restaurant Settings & Multi-Branch Manager ("إعدادات المطعم والفروع"):
   - Clean 2-section settings layout: Restaurant Info card (name, phone, working hours, delivery fee, ETA) and Multi-Branch Chain Management card listing branches ("فرع المعادي"، "فرع مدينة نصر"، "فرع التجمع") with address, open/closed status switch, and "+ إضافة فرع" button.
```

---

### الدفعة 3: لوحة Super Admin + استوديو تخصيص الهوية (Super Admin & White-Label — 2 Screens)

```text
Using the exact Foodie Arabic RTL design system (Cairo font, #FFFAF6 canvas, #4F46E5 indigo secondary accent for platform governance, #1C1917 right sidebar, 20px white cards), design 2 web screens (1440px) for the Super Admin role:

1. Super Admin Overview, Restaurants, Users & Join Requests ("لوحة مدير المنصة"):
   - Right-hand indigo-accented dark sidebar: "نظرة عامة"، "المطاعم"، "المستخدمون"، "طلبات الانضمام"، "الهوية ووضع التشغيل".
   - Top 4 KPI cards: "إجمالي المطاعم (24)"، "المستخدمون (1,420)"، "طلبات اليوم (186)"، "طلبات انضمام معلقة (5)".
   - Split management view:
     a) Pending Restaurant Join Requests cards ("مطعم بيتزا روما" etc.) with green "موافقة" and red "رفض" buttons.
     b) Clean Restaurants & Users data table with search, role badge ("Customer" / "Restaurant Admin"), status pill ("نشط" / "موقوف"), orders count, and activate/suspend toggle switch.

2. Platform Mode & White-Label Brand Customizer ("تخصيص الهوية ووضع التشغيل"):
   - Section A: Operation Mode segmented selector cards:
     - "وضع السوق العام (Marketplace Mode)" — active card
     - "وضع السلسلة الخاصة (White-Label Chain Mode)"
   - Section B: Instant Brand Theme Presets powered by CSS Variables:
     3 clickable visual theme cards with color swatches + mini live preview frame:
     1) "الافتراضي الدافئ" (#F97316 orange + #FFFAF6 cream)
     2) "الأخضر النظيف — Flat-Green" (#16A34A green + #FFFFFF white)
     3) "الداكن الفاخر — Dark Gold" (#121212 charcoal + #EAB308 gold)
   - Brand logo uploader, brand name input, and primary "حفظ وتطبيق الهوية" CTA button.
```

---

### الدفعة 4 (اختياري): توليد نسختي الـ White-Label للموبايل لاختبار مرونة التصميم

```text
Restyle the exact Foodie Customer Home and Restaurant Detail mobile screens (Arabic RTL, Cairo font) into two White-Label chain brand variants to showcase CSS Variables theming:

Variant A ("Flat-Green Healthy Chain"):
- Clean white background #FFFFFF, emerald green primary #16A34A, crisp 1px #E2E8F0 borders instead of heavy shadows, minimal flat cards, Tajawal/Cairo typography, and a fixed mobile bottom navigation bar ("الرئيسية"، "المنيو"، "السلة"، "طلباتي").

Variant B ("Dark Gold Luxury Grill Chain"):
- Deep matte dark background #121212, elevated #1E1E1E cards, warm gold accent #EAB308, crisp white text #FAFAFA, angled premium food photography cards, and gold CTA buttons.
```

---

## نصائح سريعة للعمل مع Stitch (حتى تحصل على أفضل نتيجة):
- **ارفع `DESIGN.md` أولاً** أو الصق التوكنز قبل الدفعة الأولى.
- **في تعديلاتك اللاحقة على Stitch:** استخدم قاعدة التعديل الواحد في كل رسالة، مثلاً:
  - *"Make the Branch Selector dropdown more prominent above the Menu tabs."*
  - *"Ensure all text alignment and icons follow strict Arabic RTL reading order from right to left."*
  - *"Add a Loading skeleton state and Empty state preview below the restaurant grid."*
- **بعد اعتماد الشاشات في Stitch:** صدّر الـ HTML/CSS أو خذ الكود لتقسيمه إلى React + TypeScript Components مع الحفاظ على متغيرات CSS (`CSS Variables`) الخاصة بنظام `BrandContext`.
