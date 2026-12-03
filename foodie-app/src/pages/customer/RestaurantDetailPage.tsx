import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Bike,
  CheckCircle2,
  Clock3,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Store,
} from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { EmptyState } from '../../components/EmptyState'
import { useCart } from '../../context/CartContext'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { reviewsSeed } from '../../data'
import { money } from '../../lib/format'
import type { MenuItem } from '../../types'

type Tab = 'menu' | 'reviews' | 'info'

export function RestaurantDetailPage() {
  const { id } = useParams()
  const { restaurants, menuItems } = useData()
  const { items: cartItems, addItem, setQty, openCart, total } = useCart()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [tab, setTab] = useState<Tab>('menu')
  const [menuCat, setMenuCat] = useState('الكل')

  const restaurant = restaurants.find((entry) => entry.id === id)
  const restaurantMenu = useMemo(
    () => menuItems.filter((item) => item.restaurantId === id),
    [menuItems, id],
  )
  const categories = useMemo(
    () => ['الكل', ...Array.from(new Set(restaurantMenu.map((item) => item.category)))],
    [restaurantMenu],
  )
  const visibleMenu = restaurantMenu.filter((item) => menuCat === 'الكل' || item.category === menuCat)
  const cartForRestaurant = cartItems.filter((line) => line.restaurantId === id)
  const cartCount = cartForRestaurant.reduce((sum, line) => sum + line.qty, 0)

  if (!restaurant) {
    return (
      <div className="container-page py-16">
        <EmptyState
          icon={<Store className="h-7 w-7" />}
          title="المطعم غير موجود"
          text="ربما تم حذف المطعم أو أن الرابط غير صحيح."
          action={
            <Link to="/" className="btn btn-primary btn-sm">
              العودة للرئيسية
            </Link>
          }
        />
      </div>
    )
  }

  const qtyFor = (itemId: string) => cartItems.find((line) => line.id === itemId)?.qty ?? 0

  const handleAdd = (menuItem: MenuItem) => {
    if (!menuItem.available) {
      showToast('هذا المنتج غير متاح حاليًا', 'error')
      return
    }
    const result = addItem(menuItem, restaurant)
    if (result === 'replaced') {
      showToast('لديك طلب من مطعم آخر — تم استبدال السلة بالطلب الجديد', 'info')
    } else {
      showToast(`تمت إضافة «${menuItem.name}» للسلة`)
    }
  }

  return (
    <div className="container-page pb-28 pt-5">
      <Link to="/" className="mb-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-muted transition hover:text-primary">
        <ArrowRight className="h-4 w-4" /> العودة للمطاعم
      </Link>

      <div className="relative h-64 overflow-hidden rounded-hero bg-surface-container sm:h-72">
        <img src={restaurant.image} alt={restaurant.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
        <div className="absolute inset-x-5 bottom-5 text-white sm:inset-x-7">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            {restaurant.badge && <span className="pill bg-primary-container text-white">{restaurant.badge}</span>}
            <span className="pill bg-white/20 text-white backdrop-blur">
              <Star className="h-3.5 w-3.5 fill-current text-amber-300" /> {restaurant.rating} ({restaurant.reviews} تقييم)
            </span>
          </div>
          <h1 className="text-3xl font-black sm:text-4xl">{restaurant.name}</h1>
          <p className="mt-1 text-xs font-semibold text-white/80 sm:text-sm">{restaurant.cuisine}</p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 rounded-card border border-line bg-surface-white p-4 text-xs font-extrabold sm:grid-cols-4">
        <span className="flex items-center gap-2">
          <Star className="h-4 w-4 text-warning" /> {restaurant.rating} من 5
        </span>
        <span className="flex items-center gap-2">
          <Clock3 className="h-4 w-4 text-primary-container" /> التوصيل {restaurant.deliveryTime} دقيقة
        </span>
        <span className="flex items-center gap-2">
          <Bike className="h-4 w-4 text-positive" />
          {restaurant.deliveryFee === 0 ? 'توصيل مجاني' : `رسوم التوصيل ${money(restaurant.deliveryFee)}`}
        </span>
        <span className="flex items-center gap-2">
          <Store className="h-4 w-4 text-indigo" /> {restaurant.branches} فروع
        </span>
      </div>

      <div className="mt-6 flex gap-1 border-b border-line">
        {[
          { id: 'menu' as Tab, label: 'المنيو' },
          { id: 'reviews' as Tab, label: `التقييمات (${restaurant.reviews})` },
          { id: 'info' as Tab, label: 'معلومات المطعم' },
        ].map((entry) => (
          <button
            key={entry.id}
            type="button"
            onClick={() => setTab(entry.id)}
            className={`-mb-px border-b-[3px] px-4 py-3 text-sm font-black transition ${
              tab === entry.id ? 'border-primary-container text-primary' : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            {entry.label}
          </button>
        ))}
      </div>

      {tab === 'menu' && (
        <div className="mt-6 grid items-start gap-5 lg:grid-cols-[200px_minmax(0,1fr)]">
          <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-card border border-line bg-surface-white p-2 lg:sticky lg:top-24 lg:flex-col">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setMenuCat(category)}
                className={`shrink-0 rounded-lg px-3 py-2 text-start text-xs font-extrabold transition ${
                  menuCat === category ? 'bg-primary-soft text-primary' : 'text-muted hover:bg-surface-low'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {visibleMenu.map((item) => {
              const qty = qtyFor(item.id)
              return (
                <article
                  key={item.id}
                  className={`flex gap-3 rounded-card border border-line bg-surface-white p-3 transition hover:border-primary-container/40 hover:shadow-card ${
                    item.available ? '' : 'opacity-60'
                  }`}
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface-container">
                    <span className="absolute inset-0 grid place-items-center text-2xl">{item.emoji}</span>
                    {item.image && (
                      <img src={item.image} alt="" className="relative h-full w-full object-cover" loading="lazy" />
                    )}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-black leading-5">{item.name}</h3>
                      {!item.available && <span className="pill bg-danger-soft text-danger">غير متاح</span>}
                    </div>
                    <p className="mt-1 line-clamp-2 text-[11px] font-semibold leading-5 text-muted">{item.description}</p>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                      <span className="text-sm font-black text-primary">{money(item.price)}</span>
                      {qty > 0 ? (
                        <div className="flex items-center gap-1 rounded-lg bg-primary-soft p-1">
                          <button
                            type="button"
                            onClick={() => setQty(item.id, qty - 1)}
                            className="grid h-7 w-7 place-items-center rounded-md bg-white text-primary shadow-sm"
                            aria-label="تقليل"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-5 text-center text-xs font-black">{qty}</span>
                          <button
                            type="button"
                            onClick={() => setQty(item.id, qty + 1)}
                            className="grid h-7 w-7 place-items-center rounded-md bg-white text-primary shadow-sm"
                            aria-label="زيادة"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleAdd(item)}
                          disabled={!item.available}
                          className="grid h-8 w-8 place-items-center rounded-lg bg-primary-container text-white transition hover:bg-primary disabled:opacity-40"
                          aria-label="إضافة للسلة"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
            {visibleMenu.length === 0 && (
              <div className="sm:col-span-2">
                <EmptyState icon={<ShoppingBag className="h-7 w-7" />} title="لا توجد منتجات في هذا التصنيف" />
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'reviews' && (
        <div className="mt-6 grid gap-4">
          <div className="card flex flex-wrap items-center justify-between gap-4 p-5">
            <div className="flex items-center gap-3">
              <span className="text-4xl font-black">{restaurant.rating}</span>
              <div>
                <div className="flex text-warning">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <div className="mt-1 text-xs font-bold text-muted">بناءً على {restaurant.reviews} تقييم</div>
              </div>
            </div>
            <span className="pill bg-positive-soft text-positive">
              <CheckCircle2 className="h-3.5 w-3.5" /> مطعم موثّق
            </span>
          </div>
          {reviewsSeed.map((review) => (
            <div key={review.id} className="card p-5">
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-soft text-xs font-black text-primary">
                    {review.name.charAt(0)}
                  </span>
                  <div>
                    <div className="text-sm font-black">{review.name}</div>
                    <div className="text-[10px] font-bold text-muted">{review.date}</div>
                  </div>
                </div>
                <div className="flex text-warning">
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <Star key={index} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-xs font-semibold leading-6 text-muted">{review.text}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'info' && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="card p-5">
            <h3 className="mb-2 text-sm font-black">عن المطعم</h3>
            <p className="text-xs font-semibold leading-7 text-muted">{restaurant.description}</p>
          </div>
          <div className="card p-5">
            <h3 className="mb-3 text-sm font-black">معلومات التوصيل</h3>
            <ul className="space-y-2 text-xs font-semibold text-muted">
              <li className="flex justify-between">
                <span>وقت التوصيل</span>
                <b className="text-ink">{restaurant.deliveryTime} دقيقة</b>
              </li>
              <li className="flex justify-between">
                <span>رسوم التوصيل</span>
                <b className="text-ink">{restaurant.deliveryFee === 0 ? 'مجاني' : money(restaurant.deliveryFee)}</b>
              </li>
              <li className="flex justify-between">
                <span>الحد الأدنى للطلب</span>
                <b className="text-ink">{money(restaurant.minOrder)}</b>
              </li>
              <li className="flex justify-between">
                <span>ساعات العمل</span>
                <b className="text-ink">11 ص — 12 ص</b>
              </li>
            </ul>
          </div>
        </div>
      )}

      {cartCount > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface-white/95 p-3 backdrop-blur">
          <div className="container-page flex items-center gap-3">
            <button type="button" onClick={openCart} className="relative grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -start-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-primary-container px-1 text-[10px] font-black text-white">
                {cartCount}
              </span>
            </button>
            <div className="flex-1">
              <div className="text-[10px] font-bold text-muted">إجمالي الطلب</div>
              <div className="text-base font-black">{money(total)}</div>
            </div>
            <button type="button" onClick={() => navigate('/checkout')} className="btn btn-primary">
              إتمام الطلب
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
