import { useEffect, useMemo, useState } from 'react'
import { Bike, KeyRound, MapPin, Navigation, Receipt, RotateCcw, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { OrderStepper } from '../../components/delivery/OrderTimeline'
import { StarRating } from '../../components/delivery/StarRating'
import { EmptyState } from '../../components/EmptyState'
import { StatusBadge, statusMeta } from '../../components/StatusBadge'
import { useData } from '../../context/DataContext'
import { money, timeLabel } from '../../lib/format'
import type { Order } from '../../types'

type Filter = 'all' | 'active' | 'done'

export function MyOrdersPage() {
  const { orders, refresh } = useData()
  const [filter, setFilter] = useState<Filter>('all')

  const mine = useMemo(() => orders.filter((order) => order.mine), [orders])
  const hasActive = mine.some((order) => !['delivered', 'rejected'].includes(order.status))

  // تحديث تلقائي لحالة الطلبات الجارية.
  useEffect(() => {
    if (!hasActive) return
    const timer = window.setInterval(() => void refresh(), 8000)
    return () => window.clearInterval(timer)
  }, [hasActive, refresh])
  const visible = useMemo(() => {
    if (filter === 'active') return mine.filter((order) => !['delivered', 'rejected'].includes(order.status))
    if (filter === 'done') return mine.filter((order) => ['delivered', 'rejected'].includes(order.status))
    return mine
  }, [mine, filter])

  return (
    <div className="container-page py-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black">طلباتي</h1>
          <p className="mt-1 text-xs font-bold text-muted">تابع حالة طلباتك من التحضير حتى التوصيل.</p>
        </div>
        <div className="flex gap-1 rounded-full border border-line bg-surface-white p-1 text-[11px] font-extrabold">
          {[
            { id: 'all' as Filter, label: 'الكل' },
            { id: 'active' as Filter, label: 'الحالية' },
            { id: 'done' as Filter, label: 'المكتملة' },
          ].map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => setFilter(entry.id)}
              className={`rounded-full px-4 py-1.5 transition ${
                filter === entry.id ? 'bg-primary-container text-white' : 'text-muted hover:text-ink'
              }`}
            >
              {entry.label}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={<Receipt className="h-7 w-7" />}
          title="لا توجد طلبات هنا"
          text="ابدأ أول طلب من المطاعم القريبة منك."
          action={
            <Link to="/" className="btn btn-primary btn-sm">
              تصفّح المطاعم
            </Link>
          }
        />
      ) : (
        <div className="grid gap-4">
          {visible.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  )
}

function OrderCard({ order }: { order: Order }) {
  const rejected = order.status === 'rejected'
  const active = !['delivered', 'rejected'].includes(order.status)

  return (
    <article className="card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-black">#{order.id}</h2>
            <span className="text-sm font-bold text-muted">· {order.restaurantName}</span>
          </div>
          <div className="mt-1 text-[11px] font-bold text-muted">
            {timeLabel(order.createdAt)} · {order.items.map((item) => `${item.qty}× ${item.name}`).join('، ')}
          </div>
        </div>
        <StatusBadge status={order.status} />
      </div>

      {rejected ? (
        <div className="mt-4 rounded-xl bg-danger-soft px-4 py-3 text-xs font-bold text-danger">
          تم رفض الطلب من المطعم. يمكنك المحاولة مرة أخرى أو اختيار مطعم آخر.
        </div>
      ) : (
        <div className="mt-5">
          <OrderStepper status={order.status} />
        </div>
      )}

      {active && order.deliveryCode && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-primary-soft px-4 py-2.5">
          <span className="flex items-center gap-1.5 text-[11px] font-extrabold text-primary">
            <KeyRound className="h-3.5 w-3.5" /> كود التسليم — اديه للمندوب عند الاستلام
          </span>
          <span dir="ltr" className="text-lg font-black tracking-[0.35em] text-primary">
            {order.deliveryCode}
          </span>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <div className="space-y-1 text-[11px] font-bold text-muted">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> {order.address}
          </div>
          <div className="flex items-center gap-1.5">
            <Bike className="h-3.5 w-3.5" />
            {order.courierName && order.status === 'onway'
              ? `${order.courierName} في الطريق إليك`
              : statusMeta[order.status].label}
          </div>
          {order.rating && (
            <div className="flex items-center gap-1.5">
              تقييمك: <StarRating value={order.rating.stars} size="sm" />
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="me-1 text-base font-black">{money(order.total)}</span>
          {!rejected && (
            <Link to={`/track/${order.id}`} className={`btn btn-sm ${active ? 'btn-primary' : 'btn-ghost'}`}>
              {active ? <Navigation className="h-3.5 w-3.5" /> : <Star className="h-3.5 w-3.5" />}
              {active ? 'تتبع الطلب' : order.rating ? 'التفاصيل' : 'قيّم التوصيل'}
            </Link>
          )}
          <Link to={`/restaurant/${order.restaurantId}`} className="btn btn-ghost btn-sm">
            <RotateCcw className="h-3.5 w-3.5" /> إعادة الطلب
          </Link>
        </div>
      </div>
    </article>
  )
}
