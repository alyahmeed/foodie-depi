import type {
  JoinRequest,
  MenuItem,
  Order,
  PlatformRestaurant,
  PlatformUser,
  Restaurant,
} from '../types'
import { asset } from '../lib/format'

export const restaurantsSeed: Restaurant[] = [
  {
    id: 'r1',
    name: 'برجر ستيشن',
    cuisine: 'برجر أمريكي • بطاطس مقرمشة • مشروبات',
    categories: ['برجر'],
    rating: 4.8,
    reviews: 320,
    deliveryTime: 25,
    deliveryFee: 15,
    minOrder: 50,
    branches: 3,
    image: asset('home-3.jpg'),
    badge: 'الأكثر طلبًا',
    description: 'برجر مشوي على اللهب بمكونات طازجة، بطاطس مقرمشة ومشروبات مثلجة.',
  },
  {
    id: 'r2',
    name: 'بيتزا هت',
    cuisine: 'بيتزا إيطالية • باستا • مقبلات',
    categories: ['بيتزا'],
    rating: 4.7,
    reviews: 210,
    deliveryTime: 30,
    deliveryFee: 0,
    minOrder: 60,
    branches: 5,
    image: asset('home-4.jpg'),
    badge: 'توصيل مجاني',
    description: 'بيتزا مخبوزة على الحجر بعجينة إيطالية أصلية وجبنة موزاريلا.',
  },
  {
    id: 'r3',
    name: 'سوشي هاوس',
    cuisine: 'سوشي ياباني • مأكولات بحرية • نودلز',
    categories: ['سوشي'],
    rating: 4.9,
    reviews: 180,
    deliveryTime: 35,
    deliveryFee: 20,
    minOrder: 80,
    branches: 2,
    image: asset('home-5.jpg'),
    badge: 'تقييم عالي',
    description: 'سوشي طازج يُحضّر يوميًا بأيدي طهاة متخصصين في المطبخ الياباني.',
  },
  {
    id: 'r4',
    name: 'كشري التحرير',
    cuisine: 'أكلات مصرية • كشري • طواجن',
    categories: ['مشويات', 'مصري'],
    rating: 4.8,
    reviews: 260,
    deliveryTime: 20,
    deliveryFee: 0,
    minOrder: 30,
    branches: 6,
    image: asset('home-6.jpg'),
    badge: 'توصيل مجاني',
    description: 'طعم البيت المصري الأصيل: كشري، طواجن ورز بلبن على أصوله.',
  },
  {
    id: 'r5',
    name: 'بافلو برجر',
    cuisine: 'برجر مشوي • دجاج مقرمش • صوصات',
    categories: ['برجر'],
    rating: 4.6,
    reviews: 150,
    deliveryTime: 25,
    deliveryFee: 15,
    minOrder: 50,
    branches: 4,
    image: asset('home-7.jpg'),
    badge: 'الأكثر طلبًا',
    description: 'برجر مشوي بصوصات حارة ومقرمشة على طريقة بافلو الشهيرة.',
  },
  {
    id: 'r6',
    name: 'جرين بول الصحي',
    cuisine: 'أكل صحي • سلطات • عصائر طبيعية',
    categories: ['صحي'],
    rating: 4.9,
    reviews: 95,
    deliveryTime: 20,
    deliveryFee: 0,
    minOrder: 40,
    branches: 3,
    image: asset('home-8.jpg'),
    badge: 'توصيل مجاني',
    description: 'بولات صحية متوازنة وسلطات طازجة وعصائر طبيعية بدون سكر.',
  },
  {
    id: 'r7',
    name: 'حلويات السرايا',
    cuisine: 'حلويات شرقية • تارت • كيك',
    categories: ['حلويات'],
    rating: 4.7,
    reviews: 88,
    deliveryTime: 30,
    deliveryFee: 10,
    minOrder: 40,
    branches: 2,
    image: asset('dessert.jpg'),
    badge: 'جديد',
    description: 'حلويات شرقية وغربية طازجة تُخبز يوميًا في فرن السرايا.',
  },
]

const item = (
  id: string,
  restaurantId: string,
  name: string,
  description: string,
  price: number,
  category: string,
  emoji: string,
  image?: string,
): MenuItem => ({ id, restaurantId, name, description, price, category, emoji, image, available: true })

export const menuSeed: MenuItem[] = [
  item('m-r1-1', 'r1', 'برجر دبل جبنة', 'قطعتان لحم مشوي، شيدر مزدوج، خس وطماطم وصوص خاص', 95, 'البرجر', '🍔', asset('detail-4.jpg')),
  item('m-r1-2', 'r1', 'برجر كلاسيك', 'لحم بقري 150جم، جبنة أمريكي، مخلل وصوص البرجر', 75, 'البرجر', '🍔', asset('detail-4.jpg')),
  item('m-r1-3', 'r1', 'برجر دجاج مقرمش', 'صدر دجاج مقرمش، كول سلو وصوص حار', 85, 'البرجر', '🍗', asset('home-3.jpg')),
  item('m-r1-4', 'r1', 'بطاطس بالجبنة', 'بطاطس ذهبية مقرمشة بصوص الشيدر والهالبينو', 40, 'الإضافات', '🍟', asset('detail-5.jpg')),
  item('m-r1-5', 'r1', 'ميلك شيك فانيليا', 'ميلك شيك كريمي بالفانيليا وكريمة مخفوقة', 35, 'المشروبات', '🥤', asset('detail-6.jpg')),
  item('m-r1-6', 'r1', 'كولا 330 مل', 'مشروب غازي مثلج', 20, 'المشروبات', '🥤', asset('detail-6.jpg')),

  item('m-r2-1', 'r2', 'بيتزا مارجريتا', 'صلصة طماطم، موزاريلا وريحان طازج', 140, 'البيتزا', '🍕', asset('home-4.jpg')),
  item('m-r2-2', 'r2', 'بيتزا بيبروني', 'بيبروني حار وجبنة موزاريلا مضاعفة', 165, 'البيتزا', '🍕', asset('home-4.jpg')),
  item('m-r2-3', 'r2', 'باستا ألفريدو', 'كريمة، جبنة بارميزان وثوم مع دجاج مشوي', 120, 'الباستا', '🍝', asset('home-4.jpg')),
  item('m-r2-4', 'r2', 'بروزكيتا', 'خبز محمص، طماطم، ريحان وزيت زيتون', 55, 'المقبلات', '🥖', asset('home-4.jpg')),

  item('m-r3-1', 'r3', 'سوشي بوكس 12 قطعة', 'تشكيلة سلمون وتونة وكاليفورنيا رول', 260, 'السوشي', '🍣', asset('home-5.jpg')),
  item('m-r3-2', 'r3', 'تونة نيجيري', 'تونة طازجة على أرز مضغوط مع واسابي', 95, 'السوشي', '🍣', asset('home-5.jpg')),
  item('m-r3-3', 'r3', 'رامن دجاج', 'شوربة رامن غنية بالدجاج والنودلز والخضار', 120, 'النودلز', '🍜', asset('home-5.jpg')),
  item('m-r3-4', 'r3', 'إيدامامي', 'فول صويا مبخر ومملح', 40, 'المقبلات', '🫛', asset('home-5.jpg')),

  item('m-r4-1', 'r4', 'كشري وسط', 'أرز، عدس، مكرونة، حمص وصوص طماطم وبصل مقرمش', 55, 'الكشري', '🍛', asset('home-6.jpg')),
  item('m-r4-2', 'r4', 'كشري كبير', 'نفس المكونات بحجم أكبر يكفي شخصين', 75, 'الكشري', '🍛', asset('home-6.jpg')),
  item('m-r4-3', 'r4', 'طاجن بطاطس باللحمة', 'بطاطس مطهوة ببطء مع قطع لحم في طاجن فخار', 90, 'الطواجن', '🥘', asset('home-6.jpg')),
  item('m-r4-4', 'r4', 'رز بلبن', 'رز باللبن بالقشطة والمكسرات', 35, 'الحلويات', '🍮', asset('home-6.jpg')),

  item('m-r5-1', 'r5', 'بافلو وينجز', '6 قطع دجاج بصوص بافلو الحار', 90, 'الدجاج', '🍗', asset('home-7.jpg')),
  item('m-r5-2', 'r5', 'برجر بافلو', 'برجر لحم بصوص بافلو وجبنة شيدر', 110, 'البرجر', '🍔', asset('home-7.jpg')),
  item('m-r5-3', 'r5', 'أصابع موزاريلا', '6 أصابع جبنة مقرمشة مع صوص مارينارا', 55, 'المقبلات', '🧀', asset('home-7.jpg')),
  item('m-r5-4', 'r5', 'كولا 330 مل', 'مشروب غازي مثلج', 20, 'المشروبات', '🥤', asset('home-7.jpg')),

  item('m-r6-1', 'r6', 'بول كينوا بالدجاج', 'كينوا، دجاج مشوي، أفوكادو وخضار طازج', 95, 'البولات', '🥗', asset('home-8.jpg')),
  item('m-r6-2', 'r6', 'سلطة سيزر', 'خس روماني، بارميزان، دجاج وصوص سيزر', 80, 'السلطات', '🥬', asset('home-8.jpg')),
  item('m-r6-3', 'r6', 'أفوكادو توست', 'خبز حبوب كاملة، أفوكادو وبيض مسلوق', 70, 'الفطور', '🥑', asset('home-8.jpg')),
  item('m-r6-4', 'r6', 'عصير برتقال طازج', 'برتقال طبيعي معصور بدون سكر مضاف', 35, 'العصائر', '🍊', asset('home-8.jpg')),

  item('m-r7-1', 'r7', 'تارت الفراولة', 'تارت مقرمش بالكريم والفراولة الطازجة', 75, 'التارت', '🍰', asset('dessert.jpg')),
  item('m-r7-2', 'r7', 'كيك الشوكولاتة', 'طبقات كيك شوكولاتة غنية مع جاناش', 85, 'الكيك', '🍫', asset('dessert.jpg')),
  item('m-r7-3', 'r7', 'بسبوسة بالقشطة', 'بسبوسة شرقية محشوة بالقشطة', 55, 'شرقي', '🍮', asset('dessert.jpg')),
  item('m-r7-4', 'r7', 'بقلاوة مشكلة', 'تشكيلة بقلاوة بالفستق والجوز', 65, 'شرقي', '🥮', asset('dessert.jpg')),
]

export const ordersSeed: Order[] = []

export const platformRestaurantsSeed: PlatformRestaurant[] = restaurantsSeed.map((restaurant, index) => ({
  ...restaurant,
  status: index === 4 ? 'suspended' : 'active',
  owner: ['خالد منصور', 'مريم فؤاد', 'تيمور منصور', 'ليلى سالم', 'أكرم فتحي', 'سارة خالد', 'هالة يوسف'][index] ?? 'غير محدد',
}))

export const joinRequestsSeed: JoinRequest[] = [
  { id: 'j1', name: 'كافيه النخلة', owner: 'محمد رشاد', type: 'مقهى • حلويات', date: '20 نوفمبر 2026', emoji: '☕' },
  { id: 'j2', name: 'بيت الشاورما', owner: 'عمر السيد', type: 'شاورما • مشويات', date: '19 نوفمبر 2026', emoji: '🌯' },
  { id: 'j3', name: 'سلطات بلس', owner: 'رنا إبراهيم', type: 'صحي • سلطات', date: '18 نوفمبر 2026', emoji: '🥗' },
]

export const usersSeed: PlatformUser[] = [
  { id: 'u1', name: 'أحمد محمود', email: 'user@foodie.eg', role: 'عميل', status: 'نشط', orders: 12 },
  { id: 'u2', name: 'سارة علي', email: 'sara@example.com', role: 'عميل', status: 'نشط', orders: 8 },
  { id: 'u3', name: 'خالد منصور', email: 'admin@foodie.eg', role: 'مطعم', status: 'نشط', orders: 64 },
  { id: 'u4', name: 'مريم فؤاد', email: 'maryam@example.com', role: 'مطعم', status: 'نشط', orders: 41 },
  { id: 'u5', name: 'أكرم فتحي', email: 'akram@example.com', role: 'مطعم', status: 'موقوف', orders: 23 },
  { id: 'u6', name: 'سارة خالد', email: 'super@foodie.eg', role: 'Super Admin', status: 'نشط', orders: 0 },
]

export const reviewsSeed = [
  { id: 'rv1', name: 'أحمد سامي', rating: 5, text: 'أحسن برجر جربته في المعادي، والتوصيل كان أسرع من المتوقع.', date: 'منذ 3 أيام' },
  { id: 'rv2', name: 'مريم عادل', rating: 4, text: 'الأكل لذيذ جدًا والتغليف ممتاز، بس البطاطس كانت باردة شوية.', date: 'منذ أسبوع' },
  { id: 'rv3', name: 'خالد فؤاد', rating: 5, text: 'البرجر الدبل تحفة، هطلب تاني أكيد.', date: 'منذ أسبوعين' },
]
