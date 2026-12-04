import bcrypt from 'bcryptjs'
import { randomUUID } from 'node:crypto'
import type { JoinRequest, MenuItem, Order, PublicUser, Restaurant, User } from './types.js'

export interface DBShape {
  users: User[]
  restaurants: Restaurant[]
  menuItems: MenuItem[]
  orders: Order[]
  joinRequests: JoinRequest[]
}

const id = (p: string) => `${p}-${randomUUID().slice(0, 8)}`

export const demoPasswords = {
  customer: 'User@2026',
  restaurant: 'Admin@2026',
  admin: 'Super@2026',
  courier: 'Courier@2026',
}

const ISO = /^\d{4}-\d{2}-\d{2}T/

/** ترتيب الطلبات من الأحدث للأقدم. القيم القديمة النصية (زي "منذ 5 دقائق") تيجي بعد الطلبات الحقيقية. */
export function byNewest(a: Order, b: Order): number {
  const aTime = ISO.test(a.createdAt) ? Date.parse(a.createdAt) : 0
  const bTime = ISO.test(b.createdAt) ? Date.parse(b.createdAt) : 0
  return bTime - aTime
}

export function publicUser(user: User): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    phone: user.phone,
    restaurantId: user.restaurantId,
    status: user.status,
  }
}

export function seedData(): DBShape {
  const restaurants: Restaurant[] = [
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
      image: '/images/home-3.jpg',
      badge: 'الأكثر طلبًا',
      description: 'برجر مشوي على اللهب بمكونات طازجة، بطاطس مقرمشة ومشروبات مثلجة.',
      status: 'active',
      owner: 'خالد منصور',
      ownerEmail: 'admin@foodie.eg',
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
      image: '/images/home-4.jpg',
      badge: 'توصيل مجاني',
      description: 'بيتزا مخبوزة على الحجر بعجينة إيطالية أصلية وجبنة موزاريلا.',
      status: 'active',
      owner: 'مريم فؤاد',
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
      image: '/images/home-5.jpg',
      badge: 'تقييم عالي',
      description: 'سوشي طازج يُحضّر يوميًا بأيدي طهاة متخصصين في المطبخ الياباني.',
      status: 'active',
      owner: 'تيمور منصور',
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
      image: '/images/home-6.jpg',
      badge: 'توصيل مجاني',
      description: 'طعم البيت المصري الأصيل: كشري، طواجن ورز بلبن على أصوله.',
      status: 'active',
      owner: 'ليلى سالم',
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
      image: '/images/home-7.jpg',
      badge: 'الأكثر طلبًا',
      description: 'برجر مشوي بصوصات حارة ومقرمشة على طريقة بافلو الشهيرة.',
      status: 'suspended',
      owner: 'أكرم فتحي',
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
      image: '/images/home-8.jpg',
      badge: 'توصيل مجاني',
      description: 'بولات صحية متوازنة وسلطات طازجة وعصائر طبيعية بدون سكر.',
      status: 'active',
      owner: 'سارة خالد',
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
      image: '/images/dessert.jpg',
      badge: 'جديد',
      description: 'حلويات شرقية وغربية طازجة تُخبز يوميًا في فرن السرايا.',
      status: 'active',
      owner: 'هالة يوسف',
    },
  ]

  const mi = (
    restaurantId: string,
    name: string,
    description: string,
    price: number,
    category: string,
    emoji: string,
    image?: string,
  ): MenuItem => ({ id: id('m'), restaurantId, name, description, price, category, emoji, image, available: true })

  const menuItems: MenuItem[] = [
    mi('r1', 'برجر دبل جبنة', 'قطعتان لحم مشوي، شيدر مزدوج، خس وطماطم وصوص خاص', 95, 'البرجر', '🍔', '/images/detail-4.jpg'),
    mi('r1', 'برجر كلاسيك', 'لحم بقري 150جم، جبنة أمريكي، مخلل وصوص البرجر', 75, 'البرجر', '🍔', '/images/detail-4.jpg'),
    mi('r1', 'برجر دجاج مقرمش', 'صدر دجاج مقرمش، كول سلو وصوص حار', 85, 'البرجر', '🍗', '/images/home-3.jpg'),
    mi('r1', 'بطاطس بالجبنة', 'بطاطس ذهبية مقرمشة بصوص الشيدر والهالبينو', 40, 'الإضافات', '🍟', '/images/detail-5.jpg'),
    mi('r1', 'ميلك شيك فانيليا', 'ميلك شيك كريمي بالفانيليا وكريمة مخفوقة', 35, 'المشروبات', '🥤', '/images/detail-6.jpg'),
    mi('r1', 'كولا 330 مل', 'مشروب غازي مثلج', 20, 'المشروبات', '🥤', '/images/detail-6.jpg'),
    mi('r2', 'بيتزا مارجريتا', 'صلصة طماطم، موزاريلا وريحان طازج', 140, 'البيتزا', '🍕', '/images/home-4.jpg'),
    mi('r2', 'بيتزا بيبروني', 'بيبروني حار وجبنة موزاريلا مضاعفة', 165, 'البيتزا', '🍕', '/images/home-4.jpg'),
    mi('r2', 'باستا ألفريدو', 'كريمة، جبنة بارميزان وثوم مع دجاج مشوي', 120, 'الباستا', '🍝', '/images/home-4.jpg'),
    mi('r2', 'بروزكيتا', 'خبز محمص، طماطم، ريحان وزيت زيتون', 55, 'المقبلات', '🥖', '/images/home-4.jpg'),
    mi('r3', 'سوشي بوكس 12 قطعة', 'تشكيلة سلمون وتونة وكاليفورنيا رول', 260, 'السوشي', '🍣', '/images/home-5.jpg'),
    mi('r3', 'تونة نيجيري', 'تونة طازجة على أرز مضغوط مع واسابي', 95, 'السوشي', '🍣', '/images/home-5.jpg'),
    mi('r3', 'رامن دجاج', 'شوربة رامن غنية بالدجاج والنودلز والخضار', 120, 'النودلز', '🍜', '/images/home-5.jpg'),
    mi('r3', 'إيدامامي', 'فول صويا مبخر ومملح', 40, 'المقبلات', '🫛', '/images/home-5.jpg'),
    mi('r4', 'كشري وسط', 'أرز، عدس، مكرونة، حمص وصوص طماطم وبصل مقرمش', 55, 'الكشري', '🍛', '/images/home-6.jpg'),
    mi('r4', 'كشري كبير', 'نفس المكونات بحجم أكبر يكفي شخصين', 75, 'الكشري', '🍛', '/images/home-6.jpg'),
    mi('r4', 'طاجن بطاطس باللحمة', 'بطاطس مطهوة ببطء مع قطع لحم في طاجن فخار', 90, 'الطواجن', '🥘', '/images/home-6.jpg'),
    mi('r4', 'رز بلبن', 'رز باللبن بالقشطة والمكسرات', 35, 'الحلويات', '🍮', '/images/home-6.jpg'),
    mi('r5', 'بافلو وينجز', '6 قطع دجاج بصوص بافلو الحار', 90, 'الدجاج', '🍗', '/images/home-7.jpg'),
    mi('r5', 'برجر بافلو', 'برجر لحم بصوص بافلو وجبنة شيدر', 110, 'البرجر', '🍔', '/images/home-7.jpg'),
    mi('r5', 'أصابع موزاريلا', '6 أصابع جبنة مقرمشة مع صوص مارينارا', 55, 'المقبلات', '🧀', '/images/home-7.jpg'),
    mi('r5', 'كولا 330 مل', 'مشروب غازي مثلج', 20, 'المشروبات', '🥤', '/images/home-7.jpg'),
    mi('r6', 'بول كينوا بالدجاج', 'كينوا، دجاج مشوي، أفوكادو وخضار طازج', 95, 'البولات', '🥗', '/images/home-8.jpg'),
    mi('r6', 'سلطة سيزر', 'خس روماني، بارميزان، دجاج وصوص سيزر', 80, 'السلطات', '🥬', '/images/home-8.jpg'),
    mi('r6', 'أفوكادو توست', 'خبز حبوب كاملة، أفوكادو وبيض مسلوق', 70, 'الفطور', '🥑', '/images/home-8.jpg'),
    mi('r6', 'عصير برتقال طازج', 'برتقال طبيعي معصور بدون سكر مضاف', 35, 'العصائر', '🍊', '/images/home-8.jpg'),
    mi('r7', 'تارت الفراولة', 'تارت مقرمش بالكريم والفراولة الطازجة', 75, 'التارت', '🍰', '/images/dessert.jpg'),
    mi('r7', 'كيك الشوكولاتة', 'طبقات كيك شوكولاتة غنية مع جاناش', 85, 'الكيك', '🍫', '/images/dessert.jpg'),
    mi('r7', 'بسبوسة بالقشطة', 'بسبوسة شرقية محشوة بالقشطة', 55, 'شرقي', '🍮', '/images/dessert.jpg'),
    mi('r7', 'بقلاوة مشكلة', 'تشكيلة بقلاوة بالفستق والجوز', 65, 'شرقي', '🥮', '/images/dessert.jpg'),
  ]

  const users: User[] = [
    {
      id: 'u-customer',
      name: 'أحمد محمود',
      email: 'user@foodie.eg',
      passwordHash: bcrypt.hashSync(demoPasswords.customer, 10),
      role: 'customer',
      phone: '01098765432',
      status: 'نشط',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'u-restaurant',
      name: 'خالد منصور',
      email: 'admin@foodie.eg',
      passwordHash: bcrypt.hashSync(demoPasswords.restaurant, 10),
      role: 'restaurant',
      restaurantId: 'r1',
      phone: '01234567890',
      status: 'نشط',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'u-admin',
      name: 'سارة خالد',
      email: 'super@foodie.eg',
      passwordHash: bcrypt.hashSync(demoPasswords.admin, 10),
      role: 'admin',
      phone: '01555666777',
      status: 'نشط',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'u-sara',
      name: 'سارة علي',
      email: 'sara@example.com',
      passwordHash: bcrypt.hashSync('Sara@2026', 10),
      role: 'customer',
      phone: '01111222333',
      status: 'نشط',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'u-maryam',
      name: 'مريم فؤاد',
      email: 'maryam@example.com',
      passwordHash: bcrypt.hashSync('Maryam@2026', 10),
      role: 'restaurant',
      restaurantId: 'r2',
      phone: '01022334455',
      status: 'نشط',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'u-akram',
      name: 'أكرم فتحي',
      email: 'akram@example.com',
      passwordHash: bcrypt.hashSync('Akram@2026', 10),
      role: 'restaurant',
      restaurantId: 'r5',
      phone: '01033445566',
      status: 'موقوف',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'u-courier',
      name: 'محمد السيد',
      email: 'courier@foodie.eg',
      passwordHash: bcrypt.hashSync(demoPasswords.courier, 10),
      role: 'courier',
      phone: '01011223344',
      status: 'نشط',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'u-courier2',
      name: 'كريم عادل',
      email: 'courier2@foodie.eg',
      passwordHash: bcrypt.hashSync(demoPasswords.courier, 10),
      role: 'courier',
      phone: '01022334455',
      status: 'نشط',
      createdAt: new Date().toISOString(),
    },
  ]

  // بدون طلبات تجريبية: كل الحسابات تبدأ بصفر طلبات.
  const orders: Order[] = []

  const joinRequests: JoinRequest[] = [
    { id: 'j1', name: 'كافيه النخلة', owner: 'محمد رشاد', type: 'مقهى • حلويات', date: '20 نوفمبر 2026', emoji: '☕', status: 'pending' },
    { id: 'j2', name: 'بيت الشاورما', owner: 'عمر السيد', type: 'شاورما • مشويات', date: '19 نوفمبر 2026', emoji: '🌯', status: 'pending' },
    { id: 'j3', name: 'سلطات بلس', owner: 'رنا إبراهيم', type: 'صحي • سلطات', date: '18 نوفمبر 2026', emoji: '🥗', status: 'pending' },
  ]

  return { users, restaurants, menuItems, orders, joinRequests }
}
