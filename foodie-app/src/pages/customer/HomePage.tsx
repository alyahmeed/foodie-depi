import { useMemo, useState } from 'react'
import {
  Bike,
  CakeSlice,
  Flame,
  Fish,
  Leaf,
  Pizza,
  Sandwich,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Tag,
  UtensilsCrossed,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { RestaurantCard } from '../../components/RestaurantCard'
import { useData } from '../../context/DataContext'
import { asset } from '../../lib/format'

const categories = [
  { label: 'الكل', Icon: UtensilsCrossed },
  { label: 'برجر', Icon: Sandwich },
  { label: 'بيتزا', Icon: Pizza },
  { label: 'سوشي', Icon: Fish },
  { label: 'حلويات', Icon: CakeSlice },
  { label: 'مشويات', Icon: Flame },
  { label: 'صحي', Icon: Leaf },
]

const filters = [
  { id: 'top-rated', label: 'الأعلى تقييمًا', Icon: Star },
  { id: 'fastest', label: 'الأسرع توصيلًا', Icon: Zap },
  { id: 'free-delivery', label: 'توصيل مجاني فقط', Icon: Bike },
] as const

type FilterId = (typeof filters)[number]['id']

export function HomePage() {
  const { restaurants } = useData()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('الكل')
  const [filter, setFilter] = useState<FilterId>('top-rated')

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    const list = restaurants.filter((restaurant) => {
      const matchesQuery =
        !term ||
        restaurant.name.toLowerCase().includes(term) ||
        restaurant.cuisine.toLowerCase().includes(term) ||
        restaurant.categories.some((entry) => entry.toLowerCase().includes(term))
      const matchesCategory = category === 'الكل' || restaurant.categories.includes(category)
      const matchesFree = filter !== 'free-delivery' || restaurant.deliveryFee === 0
      return matchesQuery && matchesCategory && matchesFree
    })

    if (filter === 'top-rated') list.sort((a, b) => b.rating - a.rating)
    if (filter === 'fastest') list.sort((a, b) => a.deliveryTime - b.deliveryTime)
    return list
  }, [restaurants, query, category, filter])

  const scrollToRestaurants = () => {
    document.getElementById('restaurants')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div>
      <section className="relative overflow-hidden border-b border-line bg-surface-low/70 pb-12 pt-8">
        <div className="pointer-events-none absolute -start-24 -top-24 h-96 w-96 rounded-full bg-primary-container/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -end-24 h-80 w-80 rounded-full bg-emerald-300/20 blur-3xl" />
        <div className="container-page relative z-10 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-surface-white px-4 py-2 text-[11px] font-extrabold text-muted shadow-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-positive" />
              أكثر من 120 مطعم وسلسلة في المعادي جاهزة للتوصيل الآن
            </span>
            <h1 className="mt-5 text-4xl font-black leading-[1.25] tracking-tight sm:text-5xl">
              اطلب أكلك المفضل من <span className="text-primary-container">أحسن المطاعم</span> والسلاسل
            </h1>
            <p className="mt-4 max-w-2xl text-sm font-semibold leading-8 text-muted sm:text-base">
              استمتع بأشهى الوجبات الطازجة من مطاعمك المحلية وسلاسلك المفضلة، تصلك ساخنة وفي أسرع وقت أينما كنت.
            </p>

            <form
              onSubmit={(event) => {
                event.preventDefault()
                scrollToRestaurants()
              }}
              className="mt-7 flex w-full max-w-2xl items-center gap-2 rounded-full bg-surface-white p-1.5 shadow-md transition focus-within:shadow-xl"
            >
              <Search className="ms-3 h-5 w-5 shrink-0 text-muted" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="ابحث باسم المطعم، السوشي، أو نوع الأكل..."
                className="min-w-0 flex-1 bg-transparent py-2 text-sm font-semibold outline-none placeholder:text-muted"
              />
              <button type="submit" className="btn btn-primary rounded-full px-7">
                بحث
              </button>
            </form>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-extrabold text-muted">
              <span className="flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-primary-container" /> متوسط التوصيل 25 دقيقة
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-positive" /> أسعار المطاعم الأصلية
              </span>
              <span className="flex items-center gap-1.5">
                <Tag className="h-4 w-4 text-primary-container" /> عروض حصرية يوميًا
              </span>
            </div>
          </div>

          <div className="relative hidden lg:col-span-5 lg:block">
            <div className="relative aspect-[4/3] overflow-hidden rounded-hero shadow-xl">
              <img src={asset('home-2.jpg')} alt="تشكيلة طعام من مطاعم Foodie" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl bg-surface-white/95 p-3.5 shadow-lg backdrop-blur">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-soft text-primary-container">
                    <Flame className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-black">عرض اليوم الساخن</div>
                    <div className="text-[11px] font-bold text-muted">خصم 25% على أول طلب من برجر ستيشن</div>
                  </div>
                </div>
                <span className="pill bg-positive-soft text-positive">متاح الآن</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="restaurants" className="container-page scroll-mt-24 pt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-black">تصفح حسب التصنيف</h2>
            <p className="mt-1 text-xs font-bold text-muted">اختر المذاق الذي تفضله</p>
          </div>
          <span className="text-xs font-extrabold text-muted">عرض {visible.length} مطاعم وسلاسل مميزة</span>
        </div>

        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-2">
          {categories.map(({ label, Icon }) => (
            <button
              key={label}
              type="button"
              onClick={() => setCategory(label)}
              className={`chip ${category === label ? 'chip-active' : ''}`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {filters.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={`chip text-[11px] ${filter === id ? 'chip-active' : ''}`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
          <span className="ms-auto text-xs font-extrabold text-muted">
            {visible.length} نتيجة
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>

        {visible.length === 0 && (
          <div className="rounded-card border border-dashed border-line bg-surface-white py-16 text-center">
            <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-primary-soft text-primary-container">
              <Search className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-black">لا توجد نتائج مطابقة</h3>
            <p className="mt-1 text-sm font-semibold text-muted">جرّب كلمة بحث أخرى أو غيّر التصنيف.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setCategory('الكل')
                setFilter('top-rated')
              }}
              className="btn btn-ghost btn-sm mt-4"
            >
              إعادة ضبط البحث
            </button>
          </div>
        )}
      </section>

      <section className="container-page mt-12">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { Icon: Zap, title: 'توصيل سريع', text: 'متوسط 25 دقيقة من المطعم لباب بيتك.' },
            { Icon: ShieldCheck, title: 'دفع آمن', text: 'ادفع نقدًا أو بالبطاقة عند الاستلام.' },
            { Icon: Sparkles, title: 'جودة مضمونة', text: 'مطاعم موثقة وتقييمات حقيقية من العملاء.' },
          ].map(({ Icon, title, text }) => (
            <div key={title} className="card flex items-start gap-3 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary-container">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-black">{title}</h3>
                <p className="mt-1 text-xs font-semibold leading-6 text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-10">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-hero bg-gradient-to-l from-ink to-stone-700 p-7 text-white">
          <div>
            <h3 className="text-xl font-black">عندك مطعم أو سلسلة؟</h3>
            <p className="mt-1 text-sm font-semibold text-white/70">
              انضم لمنصة Foodie ووصل لعملاء جدد مع لوحة إدارة كاملة للطلبات والمنيو.
            </p>
          </div>
          <Link to="/join" className="btn bg-white text-ink hover:bg-primary-soft">
            <Store className="h-4 w-4" /> انضم كمطعم
          </Link>
        </div>
      </section>
    </div>
  )
}
