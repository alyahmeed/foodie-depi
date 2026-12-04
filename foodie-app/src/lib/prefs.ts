// تفضيلات العرض: الثيم (فاتح/داكن) واللغة (عربي/إنجليزي).
// الترجمة للإنجليزي بتشتغل على النصوص الظاهرة في الصفحة من قاموس ثابت،
// والرجوع للعربي بيعمل reload عشان React يرجّع النصوص الأصلية.

type Lang = 'ar' | 'en'
type Theme = 'light' | 'dark'

const LANG_KEY = 'foodie.lang.v1'
const THEME_KEY = 'foodie.theme.v1'

export function getLang(): Lang {
  return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ar'
}

export function getTheme(): Theme {
  return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'
}

export function setTheme(theme: Theme) {
  localStorage.setItem(THEME_KEY, theme)
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

export function setLang(lang: Lang) {
  localStorage.setItem(LANG_KEY, lang)
  location.reload()
}

const AR = /[؀-ۿ]/

const DICT: Record<string, string> = {
  'إغلاق السلة': 'Close cart', 'سلة الطلب': 'Your cart', 'سلتك فارغة': 'Your cart is empty',
  'تصفّح المطاعم وأضف ما يشتهيك.': 'Browse restaurants and add what you crave.', 'تصفّح المطاعم': 'Browse restaurants',
  'تقليل الكمية': 'Decrease quantity', 'زيادة الكمية': 'Increase quantity', 'المجموع الفرعي': 'Subtotal',
  'رسوم التوصيل': 'Delivery fee', 'مجاني': 'Free', 'الإجمالي': 'Total', 'إتمام الطلب': 'Checkout',
  'نظرة عامة': 'Overview', 'المطاعم': 'Restaurants', 'المستخدمون': 'Users', 'المناديب': 'Couriers',
  'طلبات الانضمام': 'Join requests', 'الطلبات': 'Orders', 'المنيو': 'Menu', 'الفروع': 'Branches',
  'الإعدادات': 'Settings', 'الرئيسية': 'Home', 'إدارة المنصة': 'Platform admin', 'لوحة المطعم': 'Restaurant dashboard',
  'الموقع': 'Website', 'تسجيل الخروج': 'Log out', 'برجر ستيشن': 'Burger Station',
  'المطاعم والمستخدمين والمناديب': 'Restaurants, users and couriers', 'الطلبات والمنيو والفروع': 'Orders, menu and branches',
  'الإشعارات': 'Notifications', 'خريطة تتبع المندوب': 'Courier tracking map', 'تم استلام طلبك': 'Order received',
  'في انتظار تأكيد المطعم': 'Waiting for the restaurant to confirm', 'قيد التحضير': 'Preparing',
  'المطعم بيجهّز طلبك دلوقتي': 'The restaurant is preparing your order', 'جاهز للاستلام': 'Ready for pickup',
  'بانتظار وصول المندوب للمطعم': 'Waiting for the courier to arrive', 'في الطريق إليك': 'On the way to you',
  'المندوب استلم الطلب وجاي لك': 'The courier picked up your order', 'تم التوصيل': 'Delivered', 'بالهنا والشفا!': 'Enjoy your meal!',
  'للعملاء': 'Customers', 'طلباتي': 'My orders', 'تتبع طلب': 'Track an order', 'للشركاء': 'Partners',
  'انضم كمطعم': 'Join as a restaurant', 'دخول المطاعم والمناديب': 'Restaurant & courier login',
  'منصة لطلب الأكل من مطاعم وسلاسل القاهرة، مع تتبع لحظي لكل طلب.': 'Order food from Cairo restaurants and chains, with live tracking for every order.',
  '© 2026 Foodie. مشروع تخرج DEPI — مسار React.': '© 2026 Foodie. DEPI graduation project — React track.',
  'القاهرة، مصر': 'Cairo, Egypt', 'إغلاق': 'Close', 'توصيل مجاني': 'Free delivery', 'توصيل': 'Delivery',
  'جديد': 'New', 'في الطريق': 'On the way', 'مرفوض': 'Rejected', 'التوصيل إلى': 'Deliver to',
  'المعادي، القاهرة': 'Maadi, Cairo', 'السلة': 'Cart', 'لوحة التحكم': 'Dashboard', 'تسجيل الدخول': 'Log in',
  'القائمة': 'Menu', 'التوصيل إلى المعادي، القاهرة': 'Deliver to Maadi, Cairo', 'حساب عميل': 'Customer account',
  'مدير مطعم': 'Restaurant manager', 'صاحب السلسلة': 'Chain owner', 'مندوب توصيل': 'Delivery courier',
  'حدث خطأ غير متوقع.': 'Something went wrong.', 'كلمة المرور يجب أن تكون 8 أحرف على الأقل.': 'Password must be at least 8 characters.',
  'من فضلك أدخل الاسم بالكامل.': 'Please enter your full name.', 'عميل': 'Customer', 'مطعم': 'Restaurant',
  'مندوب': 'Courier', 'نشط': 'Active', 'الآن': 'Now', 'فشل تحديث حالة الطلب': 'Could not update the order',
  'الوجبات': 'Meals', 'فشل إضافة الصنف': 'Could not add the item', 'فشل تحديث الصنف': 'Could not update the item',
  'فشل تحديث حالة المطعم': 'Could not update the restaurant', 'فشل اعتماد طلب الانضمام': 'Could not approve the request',
  'فشل رفض طلب الانضمام': 'Could not reject the request', 'تعذّر تحميل المناديب': 'Could not load couriers',
  'أسطول التوصيل': 'Courier fleet', 'تحديث': 'Refresh', 'في الطريق الآن': 'On a trip now',
  'طلبات تنتظر مندوب': 'Orders waiting for a courier', 'توصيلات مكتملة': 'Completed deliveries',
  'مستحقات المناديب': 'Courier earnings', 'لا يوجد مناديب بعد': 'No couriers yet', 'المندوب': 'Courier',
  'الحالة': 'Status', 'التوصيلات': 'Deliveries', 'التقييم': 'Rating', 'المستحقات': 'Earnings', 'متفرغ': 'Free',
  'لا يوجد': 'None', 'السبت': 'Sat', 'الأحد': 'Sun', 'الاثنين': 'Mon', 'الثلاثاء': 'Tue', 'الأربعاء': 'Wed',
  'الخميس': 'Thu', 'الجمعة': 'Fri', 'إجمالي المطاعم': 'Total restaurants', 'عملاء ومدراء': 'Customers and managers',
  'إيرادات المنصة': 'Platform revenue', 'من الطلبات المكتملة': 'From completed orders', 'بانتظار المراجعة': 'Pending review',
  'نظرة عامة على المنصة': 'Platform overview', 'أداء Foodie اليوم ومؤشرات النمو': "Foodie's performance today",
  'الطلبات خلال الأسبوع': 'Orders this week', 'إجمالي الطلبات اليومية على المنصة': 'Total daily orders on the platform',
  'أحدث طلبات الانضمام': 'Latest join requests', 'الكل': 'All', 'مراجعة': 'Review', 'لا توجد طلبات جديدة.': 'No new requests.',
  'أفضل المطاعم': 'Top restaurants', 'لا توجد طلبات انضمام': 'No join requests',
  'كل الطلبات تمت مراجعتها. أي طلب جديد سيظهر هنا.': 'All requests are reviewed. New ones will appear here.',
  'مقدم الطلب': 'Applicant', 'التواصل': 'Contact', 'تاريخ التقديم': 'Submitted', 'موافقة': 'Approve', 'رفض': 'Reject',
  'إدارة المطاعم': 'Manage restaurants', 'ابحث باسم المطعم أو المالك...': 'Search by restaurant or owner...',
  'موقوف': 'Suspended', 'المطعم': 'Restaurant', 'المالك': 'Owner', 'إيقاف': 'Suspend', 'تفعيل': 'Activate',
  'لا توجد مطاعم مطابقة': 'No matching restaurants', 'العملاء': 'Customers', 'مدراء المطاعم': 'Restaurant managers',
  'ابحث بالاسم أو البريد...': 'Search by name or email...', 'المستخدم': 'User', 'البريد الإلكتروني': 'Email',
  'الدور': 'Role', 'عرض': 'View', 'لا يوجد مستخدمون مطابقون': 'No matching users', 'اطلب وتابع طلباتك': 'Order and track',
  'الطلبات والمنيو': 'Orders and menu', 'استلم ووصّل': 'Pick up and deliver',
  'تم إنشاء حسابك بنجاح، أهلًا بك في Foodie 🎉': 'Account created. Welcome to Foodie 🎉',
  'تعذّر تسجيل الدخول.': 'Could not log in.', 'العودة للمتجر': 'Back to the store', 'أهلًا بعودتك': 'Welcome back',
  'أنشئ حسابك في دقيقة': 'Create your account in a minute',
  'سجّل دخولك لمتابعة طلباتك أو إدارة عملك على Foodie.': 'Log in to track your orders or manage your business on Foodie.',
  'حساب عميل مجاني — اطلب من أفضل المطاعم وتابع طلبك لحظة بلحظة.': 'Free customer account — order from top restaurants and track every step.',
  'حساب جديد': 'New account', 'نوع الحساب': 'Account type', 'الاسم بالكامل': 'Full name', 'رقم الهاتف': 'Phone number',
  'كلمة المرور': 'Password', '8 أحرف على الأقل': 'At least 8 characters', 'إخفاء كلمة المرور': 'Hide password',
  'إظهار كلمة المرور': 'Show password', 'جارٍ الاتصال...': 'Connecting...', 'دخول الحساب': 'Log in',
  'إنشاء الحساب': 'Create account', 'حسابات تجريبية — دخول بضغطة واحدة': 'Demo accounts — one-click login',
  'مسح بيانات التجربة المحفوظة على هذا الجهاز': 'Clear demo data saved on this device', 'انضم كشريك': 'Become a partner',
  '+120 مطعم شريك في القاهرة والجيزة': '+120 partner restaurants in Cairo and Giza', 'م': 'M',
  'محمد في الطريق إليك': 'Mohamed is on the way', 'دقائق': 'min', 'كود التسليم': 'Delivery code',
  '«وصل سخن وفي ميعاده»': '“Arrived hot and on time”', 'كل مطاعمك المفضلة،': 'All your favorite restaurants,',
  'لحد باب البيت.': 'to your door.', '25 د': '25 min', 'متوسط التوصيل': 'Avg. delivery', 'مطعم وسلسلة': 'Restaurants & chains',
  'لحظي': 'Live', 'تتبع الطلب': 'Order tracking', 'تعذّر تحميل الطلبات': 'Could not load orders',
  'تعذّر استلام الطلب': 'Could not claim the order', 'تم إرجاع الطلب لقائمة الطلبات المتاحة': 'Order returned to the available list',
  'تعذّر إرجاع الطلب': 'Could not release the order', 'الطلب الحالي': 'Current order', 'طلبات متاحة': 'Available orders',
  'السجل': 'History', 'Foodie · تطبيق المندوب': 'Foodie · Courier app', 'أنت الآن غير متاح لاستلام طلبات': 'You are now offline',
  'أنت الآن متاح لاستلام الطلبات': 'You are now online', 'متاح': 'Online', 'غير متاح': 'Offline',
  'توصيلات اليوم': "Today's deliveries", 'أرباح اليوم': "Today's earnings", 'إجمالي الأرباح': 'Total earnings',
  'تقييمك': 'Your rating', 'مفيش طلب معاك دلوقتي': 'No active order',
  'استلم طلب من قائمة الطلبات المتاحة وابدأ التوصيل.': 'Claim an order from the available list to start delivering.',
  'أنت غير متاح حاليًا': 'You are offline', 'فعّل حالة «متاح» من الأعلى علشان تشوف الطلبات الجاهزة للاستلام.': 'Go online above to see orders ready for pickup.',
  'اجعلني متاحًا': 'Go online', 'لا توجد طلبات جاهزة الآن': 'No orders ready right now',
  'أول ما مطعم يجهّز طلب هيظهر هنا تلقائيًا.': 'Orders appear here as soon as a restaurant marks them ready.',
  'معاك طلب في الطريق — سلّمه الأول قبل ما تستلم طلب جديد.': 'You have an active order — deliver it before claiming another.',
  'لسه ما وصّلتش طلبات': 'No deliveries yet', 'الطلبات اللي هتسلّمها هتظهر هنا.': 'Orders you deliver will appear here.',
  'بدون تقييم': 'No rating', 'العودة للموقع': 'Back to website', 'ربحك': 'Your fee', 'جارٍ الاستلام...': 'Claiming...',
  'استلام الطلب': 'Claim order', 'تعذّر إرسال الموقع': 'Could not send location',
  'وصلت لعنوان العميل 📍 اطلب منه كود التسليم': "You've arrived 📍 Ask the customer for the delivery code",
  'العميل': 'Customer', 'الأصناف': 'Items', 'إيقاف المحاكاة': 'Stop simulation', 'ابدأ الرحلة (محاكاة GPS)': 'Start trip (GPS simulation)',
  'تسليم الطلب': 'Deliver order', 'اعتذار عن الطلب': 'Release order', 'الكود 4 أرقام.': 'The code is 4 digits.',
  'تعذّر تأكيد التسليم.': 'Could not confirm delivery.', 'جارٍ التأكيد...': 'Confirming...', 'تأكيد التسليم': 'Confirm delivery',
  'إلغاء': 'Cancel', 'كاش.': 'Cash.', 'أضف بعض الوجبات من المطاعم أولًا ثم أكمل الطلب.': 'Add some meals first, then check out.',
  'من فضلك أكمل الاسم ورقم الهاتف والعنوان.': 'Please fill in name, phone and address.', 'رقم الهاتف غير صحيح.': 'Invalid phone number.',
  'حدث خطأ في بيانات السلة، أعد المحاولة.': 'Cart error, please try again.', 'تعذّر إرسال الطلب، حاول مرة أخرى.': 'Could not place the order, try again.',
  'متابعة التسوق': 'Continue shopping', 'راجع بياناتك واختر طريقة الدفع المناسبة.': 'Review your details and choose a payment method.',
  'بيانات التوصيل': 'Delivery details', 'مثال: أحمد محمود': 'e.g. Ahmed Mahmoud', 'العنوان بالتفصيل': 'Full address',
  'الشارع، المبنى، الدور، المدينة': 'Street, building, floor, city', 'ملاحظات (اختياري)': 'Notes (optional)',
  'مثال: بدون بصل، اتصل عند الوصول': 'e.g. no onions, call on arrival', 'طريقة الدفع': 'Payment method',
  'نقدًا عند الاستلام': 'Cash on delivery', 'ادفع للمندوب عند التسليم': 'Pay the courier on delivery', 'بطاقة (تجريبي)': 'Card (demo)',
  'دفع محاكاة بدون خصم حقيقي': 'Simulated payment, no real charge', 'بياناتك محفوظة ولن تُستخدم إلا لإتمام الطلب.': 'Your details are only used for this order.',
  'ملخص الطلب': 'Order summary', 'جارٍ إرسال الطلب...': 'Placing order...', 'تأكيد الطلب': 'Place order',
  'برجر': 'Burgers', 'بيتزا': 'Pizza', 'سوشي': 'Sushi', 'حلويات': 'Desserts', 'مشويات': 'Grills', 'صحي': 'Healthy',
  'الأعلى تقييمًا': 'Top rated', 'الأسرع': 'Fastest', 'أكلك المفضل من مطاعم القاهرة، لحد باب بيتك.': "Your favorite food from Cairo's restaurants, to your door.",
  'اختار مطعمك، اطلب في دقيقة، وتابع المندوب على الخريطة لحد ما يوصل.': 'Pick a restaurant, order in a minute, and follow the courier on the map.',
  'ابحث عن مطعم أو أكلة...': 'Search restaurants or dishes...', 'ابحث عن مطعم أو أكلة': 'Search restaurants or dishes',
  'ابحث': 'Search', 'الأكثر طلبًا:': 'Popular:', 'المطاعم القريبة منك': 'Restaurants near you', 'ترتيب المطاعم': 'Sort restaurants',
  'مفيش مطاعم بالاسم ده': 'No restaurants with that name', 'جرّب كلمة تانية أو اختار تصنيف مختلف.': 'Try another word or category.',
  'اعرض كل المطاعم': 'Show all restaurants', 'تتبع على الخريطة': 'Track on the map',
  'تشوف المندوب وهو جاي، ومعاك وقت الوصول المتوقع.': 'See the courier coming, with the expected arrival time.',
  'كود تسليم لكل طلب': 'A delivery code for every order', 'الطلب مايتقفلش غير لما تدي المندوب الكود بتاعك.': 'The order only closes when you give the courier your code.',
  'ادفع عند الاستلام': 'Pay on delivery', 'كاش أو بطاقة، بنفس أسعار المطعم من غير زيادة.': 'Cash or card, at the same restaurant prices.',
  'عندك مطعم؟': 'Own a restaurant?', 'اعرض المنيو بتاعك على Foodie، واستقبل الطلبات وتابعها من لوحة واحدة.': 'List your menu on Foodie and manage orders from one dashboard.',
  'قدّم طلب انضمام': 'Apply to join', 'برجر • ساندويتشات': 'Burgers • Sandwiches', 'بيتزا • باستا': 'Pizza • Pasta',
  'مشويات • شاورما': 'Grills • Shawarma', 'أكل مصري • كشري': 'Egyptian • Koshary', 'صحي • سلطات': 'Healthy • Salads',
  'حلويات • مقهى': 'Desserts • Café', 'توصيل أسرع': 'Faster delivery', 'اربط طلباتك بعملاء جدد في منطقتك.': 'Reach new customers in your area.',
  'إدارة لحظية': 'Live management', 'استقبل الطلبات وحدّث حالتها من لوحة واحدة.': 'Receive and update orders from one dashboard.',
  'مراجعة سريعة': 'Quick review', 'فريق Foodie يراجع طلبك ويفعّل مطعمك.': 'The Foodie team reviews and activates your restaurant.',
  'من فضلك أكمل اسم المطعم واسم المالك ونوع المأكولات.': 'Please fill in restaurant name, owner and cuisine.',
  'تم إرسال طلب الانضمام بنجاح، سيتم مراجعته قريبًا ✅': 'Request sent. We will review it soon ✅', 'العودة للرئيسية': 'Back to home',
  'خلي مطعمك على Foodie': 'Put your restaurant on Foodie',
  'ابعت بيانات مطعمك وفريق المنصة هيراجع الطلب ويضيف مطعمك للعملاء على المنصة.': 'Send your details and our team will review and list your restaurant.',
  'إرسال طلب آخر': 'Send another request', 'اسم المطعم': 'Restaurant name', 'مثال: كافيه النخلة': 'e.g. Palm Café',
  'اسم المالك': 'Owner name', 'مثال: محمد رشاد': 'e.g. Mohamed Rashad', 'نوع المأكولات': 'Cuisine', 'رقم التواصل': 'Contact number',
  '(اختياري)': '(optional)', 'بإرسال الطلب أنت توافق على شروط استخدام منصة Foodie.': "By submitting you agree to Foodie's terms.",
  'جارٍ الإرسال...': 'Sending...', 'إرسال طلب الانضمام': 'Send request', 'لوحة إدارة كاملة': 'A full dashboard',
  'طلبات، منيو، فروع، وإعدادات الهوية البصرية لمطعمك — كل حاجة من مكان واحد.': 'Orders, menu, branches and branding — all in one place.',
  'عندك سلسلة فروع؟ اكتب اسم السلسلة في اسم المطعم، وفريق المنصة هيتواصل معاك لتجهيز باقي الفروع.': 'Have a chain? Enter the chain name and our team will set up your branches.',
  'تابع حالة طلباتك من التحضير حتى التوصيل.': 'Follow your orders from preparation to delivery.', 'الحالية': 'Active', 'المكتملة': 'Completed',
  'لا توجد طلبات هنا': 'No orders here', 'ابدأ أول طلب من المطاعم القريبة منك.': 'Start your first order from nearby restaurants.',
  'تم رفض الطلب من المطعم. يمكنك المحاولة مرة أخرى أو اختيار مطعم آخر.': 'The restaurant rejected the order. Try again or pick another restaurant.',
  'كود التسليم — اديه للمندوب عند الاستلام': 'Delivery code — give it to the courier', 'تقييمك:': 'Your rating:',
  'التفاصيل': 'Details', 'قيّم التوصيل': 'Rate delivery', 'إعادة الطلب': 'Reorder', 'المطعم غير موجود': 'Restaurant not found',
  'ربما تم حذف المطعم أو أن الرابط غير صحيح.': 'The restaurant may be removed or the link is wrong.', 'هذا المنتج غير متاح حاليًا': 'This item is unavailable',
  'لديك طلب من مطعم آخر — تم استبدال السلة بالطلب الجديد': 'Your cart was replaced with items from this restaurant',
  'العودة للمطاعم': 'Back to restaurants', 'معلومات المطعم': 'Restaurant info', 'تقليل': 'Decrease', 'زيادة': 'Increase',
  'إضافة للسلة': 'Add to cart', 'لا توجد منتجات في هذا التصنيف': 'No items in this category', 'مطعم موثّق': 'Verified restaurant',
  'عن المطعم': 'About', 'معلومات التوصيل': 'Delivery info', 'وقت التوصيل': 'Delivery time', 'الحد الأدنى للطلب': 'Minimum order',
  'ساعات العمل': 'Opening hours', 'إجمالي الطلب': 'Order total', 'تتبع طلبك': 'Track your order',
  'اكتب رقم الطلب اللي وصلك بعد التأكيد (مثلًا FD-1051).': 'Enter your order number (e.g. FD-1051).', 'رقم الطلب': 'Order number',
  'تتبع': 'Track', 'أو افتح كل طلباتي': 'or open all my orders', 'تعذّر تحميل حالة الطلب.': 'Could not load the order.',
  'جرّب رقمًا آخر': 'Try another number', 'كل طلباتي': 'All my orders', 'اعتذر المطعم عن تنفيذ الطلب': 'The restaurant declined the order',
  'لن يتم خصم أي مبلغ. تقدر تطلب من مطعم تاني في نفس اللحظة.': 'You will not be charged. You can order from another restaurant now.',
  'تم التوصيل ✓': 'Delivered ✓', 'الوصول المتوقع خلال': 'Expected arrival in', 'دقيقة': 'min', 'أنت': 'You',
  'مندوب التوصيل': 'Your courier', 'سلّم طلبك بنجاح': 'delivered your order', 'في الطريق إليك الآن': 'on the way now',
  'اتصل بالمندوب': 'Call courier', 'كود تسليم الطلب': 'Order delivery code',
  'قول الكود ده للمندوب لما يوصل، ومن غيره مش هيقدر يقفل الطلب. ما تشاركوش قبل ما تستلم.': "Tell this code to the courier on arrival. Don't share it before you receive your order.",
  'مراحل الطلب': 'Order steps', 'تم رفض الطلب من المطعم.': 'The restaurant rejected the order.',
  'الإجمالي (كاش عند الاستلام)': 'Total (cash on delivery)', 'تقييمك للتوصيل': 'Your delivery rating', 'شكرًا لتقييمك! 🌟': 'Thanks for rating! 🌟',
  'تعذّر إرسال التقييم': 'Could not send rating', 'إزاي كانت تجربة التوصيل؟': 'How was the delivery?', 'تعليق اختياري...': 'Optional comment...',
  'إرسال التقييم': 'Send rating', 'الصفحة غير موجودة': 'Page not found', 'فرع المعادي': 'Maadi branch',
  'فرع الدقي': 'Dokki branch', 'فرع مدينة نصر': 'Nasr City branch', 'تم تحديث حالة الفرع': 'Branch updated',
  'اكتب اسم الفرع والعنوان': 'Enter branch name and address', 'غير محدد': 'Not set', 'تمت إضافة الفرع بنجاح': 'Branch added',
  'إضافة فرع': 'Add branch', 'مفتوح الآن': 'Open now', 'مغلق': 'Closed', 'إغلاق الفرع مؤقتًا': 'Close temporarily',
  'فتح الفرع': 'Open branch', 'إضافة فرع جديد': 'Add a new branch', 'إضافة الفرع': 'Add branch', 'اسم الفرع': 'Branch name',
  'مثال: فرع المهندسين': 'e.g. Mohandessin branch', 'العنوان': 'Address', 'الشارع، الحي، المدينة': 'Street, area, city',
  'مدير الفرع': 'Branch manager', 'اسم المدير': 'Manager name', 'اكتب اسم الصنف.': 'Enter the item name.',
  'اكتب سعرًا صحيحًا أكبر من صفر.': 'Enter a valid price above zero.', 'تم تحديث الصنف بنجاح': 'Item updated',
  'تمت إضافة الصنف للمنيو': 'Item added to the menu', 'إضافة صنف': 'Add item', 'ابحث في المنيو...': 'Search the menu...',
  'لا توجد أصناف': 'No items', 'ابدأ بإضافة أول صنف لمنيو مطعمك.': 'Add the first item to your menu.', 'بدون وصف': 'No description',
  'تعديل': 'Edit', 'حذف': 'Delete', 'تعديل الصنف': 'Edit item', 'إضافة صنف جديد': 'Add a new item', 'حفظ التعديلات': 'Save changes',
  'إضافة الصنف': 'Add item', 'اسم الصنف': 'Item name', 'مثال: برجر دبل جبنة': 'e.g. Double cheeseburger', 'السعر (ج.م)': 'Price (EGP)',
  'التصنيف': 'Category', 'البرجر': 'Burgers', 'الوصف': 'Description', 'مكونات الصنف...': 'Ingredients...', 'الأيقونة': 'Icon',
  'جديدة': 'New', 'بانتظار المندوب': 'Awaiting courier', 'مكتملة': 'Completed', 'مرفوضة': 'Rejected', 'إدارة الطلبات': 'Manage orders',
  'لا توجد طلبات في هذا التصنيف': 'No orders in this tab', 'أي طلب جديد سيظهر هنا فورًا.': 'New orders appear here instantly.',
  'تحديث حالة الطلب': 'Update order status', 'تم قبول الطلب وبدأ التحضير': 'Order accepted, preparing', 'قبول الطلب': 'Accept order',
  'تم رفض الطلب': 'Order rejected', 'الطلب جاهز — تم إبلاغ المناديب': 'Order ready — couriers notified',
  'بانتظار مندوب يستلم الطلب': 'Waiting for a courier', 'تم إرسال الطلب للطباعة': 'Sent to printer', 'طباعة': 'Print',
  'طلبات اليوم': "Today's orders", 'كل الطلبات المسجلة': 'All recorded orders', 'طلبات جديدة': 'New orders',
  'تحتاج تأكيد الآن': 'Need confirmation', 'إيرادات مكتملة': 'Completed revenue', 'تقييم المطعم': 'Restaurant rating',
  'من 320 تقييم': 'from 320 reviews', 'نظرة سريعة على أداء مطعمك اليوم': "A quick look at today's performance",
  'أحدث الطلبات': 'Latest orders', 'آخر الطلبات الواردة لمطعمك': 'Your most recent orders', 'عرض الكل': 'View all',
  'الوقت': 'Time', 'لا توجد طلبات بعد': 'No orders yet', 'الأكثر طلبًا': 'Most ordered', 'لا توجد بيانات كافية بعد.': 'Not enough data yet.',
  'حالة المنيو': 'Menu status', 'إجمالي الأصناف': 'Total items', 'متاح للطلب': 'Available', 'إدارة المنيو': 'Manage menu',
  'الطلبات النشطة': 'Active orders', 'متابعة الآن': 'Follow now', 'برتقالي دافئ': 'Warm orange', 'أخضر طبيعي': 'Natural green',
  'بنفسجي فاخر': 'Royal purple', 'أزرق هادئ': 'Calm blue', 'وردي حيوي': 'Vivid pink', 'أسود أنيق': 'Elegant black',
  'تم حفظ إعدادات المطعم بنجاح': 'Settings saved', 'بيانات المطعم، التوصيل، والهوية البصرية': 'Restaurant details, delivery and branding',
  'بيانات المطعم': 'Restaurant details', 'الوصف / نوع المطبخ': 'Description / cuisine', 'إعدادات التوصيل': 'Delivery settings',
  'وقت التوصيل (دقيقة)': 'Delivery time (min)', 'رسوم التوصيل (ج.م)': 'Delivery fee (EGP)', 'وقت الفتح': 'Opens at',
  'وقت الإغلاق': 'Closes at', 'هوية المطعم (White-label)': 'Restaurant branding (white-label)',
  'اختر لون الهوية الذي يظهر لعملائك في صفحة المطعم.': 'Choose the brand color customers see on your page.',
  'إعدادات الحساب': 'Account settings', 'حالة التوثيق': 'Verification', 'موثّق': 'Verified',
  'رابط تغيير كلمة المرور أُرسل للبريد': 'Password reset link sent', 'تغيير كلمة المرور': 'Change password', 'حفظ الإعدادات': 'Save settings',
  // بيانات من السيرفر
  'بيتزا هت': 'Pizza Hut', 'سوشي هاوس': 'Sushi House', 'كشري التحرير': 'Koshary El Tahrir', 'بافلو برجر': 'Buffalo Burger',
  'جرين بول الصحي': 'Green Bowl', 'حلويات السرايا': 'El Saraya Sweets', 'أحمد محمود': 'Ahmed Mahmoud', 'خالد منصور': 'Khaled Mansour',
  'سارة خالد': 'Sara Khaled', 'محمد السيد': 'Mohamed El Sayed', 'كريم عادل': 'Karim Adel', 'مريم فؤاد': 'Maryam Fouad',
  'تيمور منصور': 'Taymour Mansour',
  'برجر أمريكي • بطاطس مقرمشة • مشروبات': 'American burgers • Crispy fries • Drinks', '11 ص — 12 ص': '11 AM — 12 AM',
  '11:00 ص — 12:00 ص': '11:00 AM — 12:00 AM', '11:00 ص — 1:00 ص': '11:00 AM — 1:00 AM', '12:00 م — 12:00 ص': '12:00 PM — 12:00 AM',
  '12 شارع 9، المعادي، القاهرة': '12 Street 9, Maadi, Cairo', '3 شارع التحرير، الدقي، الجيزة': '3 El Tahrir St, Dokki, Giza',
  '20 شارع عباس العقاد، مدينة نصر': '20 Abbas El Akkad St, Nasr City', 'تعذّر الاتصال بالسيرفر. تأكد أن Foodie API شغّال.': 'Could not reach the server.',
  'تقييمك بيساعد': 'Your rating helps', 'مع': 'with', 'جاهز': 'ready', 'طلب جديد': 'new',
  'مطاعم بتوصّل للمعادي دلوقتي': 'restaurants delivering to Maadi now', 'تقييم عالي': 'Top rated', 'الأكثر طلبًا ': 'Most ordered',
  'بيتزا إيطالية • باستا • مقبلات': 'Italian pizza • Pasta • Starters', 'سوشي ياباني • مأكولات بحرية • نودلز': 'Japanese sushi • Seafood • Noodles',
  'أكلات مصرية • كشري • طواجن': 'Egyptian • Koshary • Casseroles', 'برجر مشوي • دجاج مقرمش • صوصات': 'Grilled burgers • Crispy chicken • Sauces',
  'أكل صحي • سلطات • عصائر طبيعية': 'Healthy • Salads • Fresh juices', 'حلويات شرقية • تارت • كيك': 'Oriental sweets • Tarts • Cakes', 'مطعم انضم حديثًا إلى منصة Foodie.': 'A restaurant that recently joined Foodie.',
}

// نصوص فيها أرقام أو أسماء متغيرة
const PATTERNS: [RegExp, string][] = [
  [/^(\d+) مطاعم بتوصّل للمعادي دلوقتي$/, '$1 restaurants delivering to Maadi now'],
  [/^برجر ستيشن · 2 برجر دبل جبنة$/, 'Burger Station · 2 double cheeseburgers'],
  [/^2 برجر دبل جبنة$/, '2 double cheeseburgers'],
  [/^(.+) ج\.م$/, '$1 EGP'],
  [/^(.+) من 5$/, '$1 of 5'],
  [/^(\d+) نجوم$/, '$1 stars'],
  [/^توصيل (.+)$/, 'Delivery $1'],
  [/^السلة، (\d+) أصناف$/, 'Cart, $1 items'],
  [/^(\d+) مطاعم$/, '$1 restaurants'],
  [/^(\d+) من (\d+) مطاعم$/, '$1 of $2 restaurants'],
  [/^(\d+) نشط$/, '$1 active'],
  [/^(\d+) مندوب مسجّل — (\d+) في رحلة توصيل الآن$/, '$1 couriers — $2 on a trip now'],
  [/^(\d+) طلب بانتظار المراجعة$/, '$1 requests pending review'],
  [/^(\d+) مطعم وسلسلة على المنصة$/, '$1 restaurants and chains'],
  [/^(\d+) مستخدم مسجل على المنصة$/, '$1 registered users'],
  [/^(\d+) طلب تم توصيله$/, '$1 orders delivered'],
  [/^(\d+) صنف — (\d+) متاح للطلب$/, '$1 items — $2 available'],
  [/^(\d+) فروع — (\d+) مفتوح الآن$/, '$1 branches — $2 open now'],
  [/^(\d+) طلب إجمالًا — (\d+)/, '$1 orders total — $2'],
  [/^طلب جديد$/, 'new'],
  [/^أهلًا بعودتك، (.+)$/, 'Welcome back, $1'],
  [/^أهلًا، (.+)$/, 'Hi, $1'],
  [/^دخول تجريبي: (.+)$/, 'Demo login: $1'],
  [/^تم تأكيد طلبك رقم (.+) بنجاح 🎉$/, 'Order $1 confirmed 🎉'],
  [/^استلمت الطلب #(.+) — اتجه للمطعم 🛵$/, 'Claimed order #$1 — head to the restaurant 🛵'],
  [/^تم تسليم الطلب #(.+) — (.+) 🎉$/, 'Order #$1 delivered — $2 🎉'],
  [/^تسليم الطلب #(.+)$/, 'Deliver order #$1'],
  [/^(.+) في الطريق إليك$/, '$1 is on the way'],
  [/^تمت إضافة «(.+)» للسلة$/, 'Added “$1” to cart'],
  [/^رسوم التوصيل (.+)$/, 'Delivery fee $1'],
  [/^التقييمات \((.+)\)$/, 'Reviews ($1)'],
  [/^لم نجد الطلب #(.+)$/, 'Order #$1 not found'],
  [/^· إلى (.+)$/, '· to $1'],
  [/^آخر تحديث (.+)$/, 'Updated $1'],
  [/^تم فتح ملف (.+)$/, 'Opened $1'],
  [/^تمت الموافقة على «(.+)» وإضافته للمنصة$/, '“$1” approved and added'],
  [/^تم رفض طلب «(.+)»$/, 'Rejected “$1”'],
  [/^تم إيقاف «(.+)» مؤقتًا$/, '“$1” suspended'],
  [/^تم تفعيل «(.+)»$/, '“$1” activated'],
  [/^تم إخفاء «(.+)» من المنيو$/, '“$1” hidden from menu'],
  [/^طلب #(.+) · (.+)$/, 'Order #$1 · $2'],
  [/^منذ (\d+) (دقائق|دقيقة|د)$/, '$1 min ago'],
  [/^منذ دقيقتين$/, '2 min ago'],
  [/^منذ دقيقة$/, '1 min ago'],
  [/^منذ ساعة$/, '1 hour ago'],
  [/^منذ (\d+) (ساعات|ساعة|س)$/, '$1 h ago'],
]

const FRAGMENTS: [string, string][] = [
  ['ج.م', 'EGP'], ['دقيقة', 'min'], ['د', 'min'], ['ص', 'AM'], ['م', 'PM'],
]

function translate(raw: string): string {
  const text = raw.trim()
  if (!text || !AR.test(text)) return raw
  let out = DICT[text]
  if (!out) {
    for (const [re, rep] of PATTERNS) {
      if (re.test(text)) {
        out = text.replace(re, rep)
        break
      }
    }
  }
  if (out) {
    // ترجم الأجزاء المتغيرة جوه الجملة لو هي نفسها عربي
    out = out.replace(/[؀-ۿ][^—·,()“”]*[؀-ۿ]|[؀-ۿ]/g, (part) => DICT[part.trim()] ?? part)
  } else {
    out = text
    for (const [ar, en] of FRAGMENTS) out = out.replace(new RegExp(`(^|\\s)${ar.replace('.', '\\.')}(?=\\s|$)`, 'g'), `$1${en}`)
    if (out === text) return raw
  }
  return raw.replace(text, out)
}

const ATTRS = ['placeholder', 'aria-label', 'title']

function translateNode(node: Node) {
  if (node.nodeType === Node.TEXT_NODE) {
    const value = node.nodeValue ?? ''
    if (AR.test(value)) {
      const next = translate(value)
      if (next !== value) node.nodeValue = next
    }
    return
  }
  if (!(node instanceof Element) || node.tagName === 'SCRIPT' || node.tagName === 'STYLE') return
  for (const attr of ATTRS) {
    const value = node.getAttribute(attr)
    if (value && AR.test(value)) {
      const next = translate(value)
      if (next !== value) node.setAttribute(attr, next)
    }
  }
  node.childNodes.forEach(translateNode)
}

export function initPrefs() {
  document.documentElement.classList.toggle('dark', getTheme() === 'dark')
  if (getLang() !== 'en') return
  document.documentElement.lang = 'en'
  document.documentElement.dir = 'ltr'
  document.title = 'Foodie — Food delivery'
  const start = () => {
    translateNode(document.body)
    new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'characterData') translateNode(m.target)
        else if (m.type === 'attributes') translateNode(m.target)
        else m.addedNodes.forEach(translateNode)
      }
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS })
  }
  if (document.body) start()
  else document.addEventListener('DOMContentLoaded', start)
}
