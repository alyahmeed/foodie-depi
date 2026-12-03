import { useMemo, useState } from 'react'
import {
  Banknote,
  Bike,
  CakeSlice,
  Fish,
  Flame,
  Leaf,
  MapPinned,
  Pizza,
  Sandwich,
  Search,
  ShieldCheck,
  Star,
  Store,
  UtensilsCrossed,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { DeliveryMap } from '../../components/delivery/DeliveryMap'
import { RestaurantCard } from '../../components/RestaurantCard'
import { useData } from '../../context/DataContext'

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
  { id: 'fastest', label: 'الأسرع', Icon: Zap },
  { id: 'free-delivery', label: 'توصيل مجاني', Icon: Bike },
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
      <section className="border-b border-line bg-surface-white">
        <div className="container-page grid items-center gap-12 py-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:py-16">
          <div>
            <p className="flex items-center gap-2 text-sm text-muted">
              <span className="h-2 w-2 rounded-full bg-positive" />
              {restaurants.length} مطاعم بتوصّل للمعادي دلوقتي
            </p>
            <h1 className="mt-4 max-w-2xl text-balance text-[38px] font-bold leading-[1.3] text-ink sm:text-[48px]">
              أكلك المفضل من مطاعم القاهرة، لحد باب بيتك.
            </h1>
            <p className="mt-4 max-w-lg text-base leading-8 text-muted">
              اختار مطعمك، اطلب في دقيقة، وتابع المندوب على الخريطة لحد ما يوصل.
            </p>

            <form
              onSubmit={(event) => {
                event.preventDefault()
                scrollToRestaurants()
              }}
              className="mt-8 flex max-w-xl items-center gap-2 rounded-2xl border border-line bg-surface-white p-1.5 transition focus-within:border-primary-container focus-within:ring-4 focus-within:ring-primary-soft"
            >
              <Search className="ms-3 h-5 w-5 shrink-0 text-muted" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="ابحث عن مطعم أو أكلة..."
                aria-label="ابحث عن مطعم أو أكلة"
                className="min-w-0 flex-1 bg-transparent py-2.5 text-[15px] outline-none placeholder:text-muted/70"
              />
              <button type="submit" className="btn btn-primary h-11 px-6">
                ابحث
              </button>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-muted">الأكثر طلبًا:</span>
              {['برجر', 'بيتزا', 'سوشي', 'مشويات'].map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    setCategory(label)
                    scrollToRestaurants()
                  }}
                  className="rounded-full bg-surface-low px-3 py-1 text-ink transition-colors hover:bg-surface-container"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <HeroOrderCard />
        </div>
      </section>

      <section id="restaurants" className="container-page scroll-mt-20 pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">المطاعم القريبة منك</h2>
            <p className="mt-1 text-sm text-muted">
              {visible.length === restaurants.length ? `${visible.length} مطاعم` : `${visible.length} من ${restaurants.length} مطاعم`}
            </p>
          </div>
          <div role="group" aria-label="ترتيب المطاعم" className="flex rounded-xl border border-line bg-surface-white p-1 text-xs">
            {filters.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-colors ${
                  filter === id ? 'bg-surface-low font-semibold text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="no-scrollbar mt-5 flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map(({ label, Icon }) => (
            <button
              key={label}
              type="button"
              aria-pressed={category === label}
              onClick={() => setCategory(label)}
              className={`chip ${category === label ? 'chip-active' : ''}`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>

        {visible.length === 0 && (
          <div className="rounded-card border border-dashed border-line bg-surface-white py-16 text-center">
            <Search className="mx-auto mb-3 h-7 w-7 text-muted" />
            <h3 className="text-lg font-bold">مفيش مطاعم بالاسم ده</h3>
            <p className="mt-1 text-sm text-muted">جرّب كلمة تانية أو اختار تصنيف مختلف.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setCategory('الكل')
                setFilter('top-rated')
              }}
              className="btn btn-ghost btn-sm mt-4"
            >
              اعرض كل المطاعم
            </button>
          </div>
        )}
      </section>

      <section className="container-page mt-20">
        <div className="grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
          {[
            { Icon: MapPinned, title: 'تتبع على الخريطة', text: 'تشوف المندوب وهو جاي، ومعاك وقت الوصول المتوقع.' },
            { Icon: ShieldCheck, title: 'كود تسليم لكل طلب', text: 'الطلب مايتقفلش غير لما تدي المندوب الكود بتاعك.' },
            { Icon: Banknote, title: 'ادفع عند الاستلام', text: 'كاش أو بطاقة، بنفس أسعار المطعم من غير زيادة.' },
          ].map(({ Icon, title, text }) => (
            <div key={title}>
              <Icon className="h-6 w-6 text-primary-container" strokeWidth={1.75} />
              <h3 className="mt-3 text-base font-bold">{title}</h3>
              <p className="mt-1 text-sm leading-7 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-16">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-hero bg-ink px-8 py-9 text-white">
          <div>
            <h3 className="text-xl font-bold">عندك مطعم؟</h3>
            <p className="mt-1.5 max-w-md text-sm leading-7 text-white/65">
              اعرض المنيو بتاعك على Foodie، واستقبل الطلبات وتابعها من لوحة واحدة.
            </p>
          </div>
          <Link to="/join" className="btn bg-white text-ink hover:bg-surface-container">
            <Store className="h-4 w-4" /> قدّم طلب انضمام
          </Link>
        </div>
      </section>
    </div>
  )
}

/** كارت الطلب الحي في الـ hero: نفس خريطة التتبع اللي العميل بيشوفها بعد الطلب. */
function HeroOrderCard() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="rounded-hero border border-line bg-surface-white p-3 shadow-float">
        <DeliveryMap status="onway" progress={62} className="aspect-[16/10]" />
        <div className="flex items-center gap-3 px-2 pb-2 pt-4">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-indigo-soft text-indigo">
            <Bike className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1 leading-snug">
            <div className="text-sm font-semibold">محمد في الطريق إليك</div>
            <div className="text-xs text-muted">برجر ستيشن · 2 برجر دبل جبنة</div>
          </div>
          <div className="text-end leading-tight">
            <div className="font-display text-2xl font-bold text-ink">8</div>
            <div className="text-[11px] text-muted">دقائق</div>
          </div>
        </div>
        <div className="mx-2 mb-2 h-1.5 overflow-hidden rounded-full bg-surface-low">
          <div className="h-full w-[62%] rounded-full bg-primary-container" />
        </div>
      </div>
    </div>
  )
}
