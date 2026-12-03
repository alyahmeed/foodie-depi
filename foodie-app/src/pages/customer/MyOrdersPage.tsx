import { useMemo, useState } from 'react'
import { Bike, CheckCircle2, ChefHat, Clock3, MapPin, Receipt, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EmptyState } from '../../components/EmptyState'
import { StatusBadge, statusMeta } from '../../components/StatusBadge'
import { useData } from '../../context/DataContext'
import { money } from '../../lib/format'
import type { Order, OrderStatus } from '../../types'

const steps: { status: OrderStatus; label: string; Icon: typeof Clock3 }[] = [
  { status: 'new', label: 'تم الطلب', Icon: Clock3 },
  { status: 'preparing', label: 'قيد التحضير', Icon: ChefHat },
  { status: 'onway', label: 'في الطريق', Icon: Bike },
  { status: 'delivered', label: 'تم التوصيل', Icon: CheckCircle2 },
]

type Filter = 'all' | 'active' | 'done'

export function MyOrdersPage() {
  const { orders } = useData()
  const [filter, setFilter] = useState<Filter>('all')

  const mine = useMemo(() => orders.filter((order) => order.mine), [orders])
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
  const currentIndex = steps.findIndex((step) => step.status === order.status)
  const rejected = order.status === 'rejected'

  return (
    <article className="card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-black">#{order.id}</h2>
            <span className="text-sm font-bold text-muted">· {order.restaurantName}</span>
          </div>
          <div className="mt-1 text-[11px] font-bold text-muted">
            {order.createdAt} · {order.items.map((item) => `${item.qty}× ${item.name}`).join('، ')}
          </div>
        </div>
        <StatusBadge status={order.status} />
      </div>

      {rejected ? (
        <div className="mt-4 rounded-xl bg-danger-soft px-4 py-3 text-xs font-bold text-danger">
          تم رفض الطلب من المطعم. يمكنك المحاولة مرة أخرى أو اختيار مطعم آخر.
        </div>
      ) : (
        <div className="mt-5 flex flex-wrap items-center gap-y-3">
          {steps.map((step, index) => {
            const done = currentIndex >= index
            return (
              <div key={step.status} className="flex flex-1 items-center gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${
                      done ? 'bg-positive text-white' : 'bg-surface-low text-muted'
                    }`}
                  >
                    <step.Icon className="h-4 w-4" />
                  </span>
                  <span className={`whitespace-nowrap text-[11px] font-extrabold ${done ? 'text-positive' : 'text-muted'}`}>
                    {step.label}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <span className={`mx-2 hidden h-0.5 flex-1 sm:block ${currentIndex > index ? 'bg-positive' : 'bg-line'}`} />
                )}
              </div>
            )
          })}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <div className="space-y-1 text-[11px] font-bold text-muted">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> {order.address}
          </div>
          <div className="flex items-center gap-1.5">
            <Bike className="h-3.5 w-3.5" /> {statusMeta[order.status].label}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-base font-black">{money(order.total)}</span>
          <Link to={`/restaurant/${order.restaurantId}`} className="btn btn-ghost btn-sm">
            <RotateCcw className="h-3.5 w-3.5" /> إعادة الطلب
          </Link>
        </div>
      </div>
    </article>
  )
}
