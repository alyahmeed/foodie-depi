import { useEffect, useMemo, useState } from 'react'
import { Bike, Check, ChefHat, ClipboardList, PackageCheck, Phone, Printer, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/DashboardLayout'
import { EmptyState } from '../../components/EmptyState'
import { StatusBadge, statusMeta } from '../../components/StatusBadge'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { money } from '../../lib/format'
import type { OrderStatus } from '../../types'

type Tab = 'all' | OrderStatus

const tabs: { id: Tab; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'new', label: 'جديدة' },
  { id: 'preparing', label: 'قيد التحضير' },
  { id: 'readyForPickup', label: 'بانتظار المندوب' },
  { id: 'onway', label: 'في الطريق' },
  { id: 'delivered', label: 'مكتملة' },
  { id: 'rejected', label: 'مرفوضة' },
]

export function RestaurantOrdersPage() {
  const { user } = useAuth()
  const { orders, updateOrderStatus, refresh } = useData()
  const { showToast } = useToast()
  const [tab, setTab] = useState<Tab>('all')
  const restaurantId = user?.restaurantId ?? 'r1'

  // متابعة لحظية لاستلام المناديب وتقدّم التوصيل.
  useEffect(() => {
    const timer = window.setInterval(() => void refresh(), 8000)
    return () => window.clearInterval(timer)
  }, [refresh])

  const restaurantOrders = useMemo(
    () => orders.filter((order) => order.restaurantId === restaurantId),
    [orders, restaurantId],
  )
  const visible = tab === 'all' ? restaurantOrders : restaurantOrders.filter((order) => order.status === tab)

  const change = (id: string, status: OrderStatus, message: string) => {
    updateOrderStatus(id, status)
    showToast(message)
  }

  return (
    <div>
      <PageHeader
        title="إدارة الطلبات"
        subtitle={`${restaurantOrders.length} طلب إجمالًا — ${restaurantOrders.filter((order) => order.status === 'new').length} طلب جديد`}
      />

      <div className="no-scrollbar mb-5 flex gap-1 overflow-x-auto rounded-xl border border-line bg-surface-white p-1">
        {tabs.map((entry) => (
          <button
            key={entry.id}
            type="button"
            onClick={() => setTab(entry.id)}
            className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-extrabold transition ${
              tab === entry.id ? 'bg-primary-container text-white' : 'text-muted hover:bg-surface-low hover:text-ink'
            }`}
          >
            {entry.label}
            <span className="ms-1.5 opacity-70">
              {entry.id === 'all'
                ? restaurantOrders.length
                : restaurantOrders.filter((order) => order.status === entry.id).length}
            </span>
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState icon={<ClipboardList className="h-7 w-7" />} title="لا توجد طلبات في هذا التصنيف" text="أي طلب جديد سيظهر هنا فورًا." />
      ) : (
        <div className="grid gap-4">
          {visible.map((order) => (
            <article key={order.id} className="card overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface-low/60 px-5 py-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-sm font-black">#{order.id}</h2>
                  <StatusBadge status={order.status} />
                  <span className="text-[11px] font-bold text-muted">{order.createdAt}</span>
                </div>
                <span className="text-lg font-black">{money(order.total)}</span>
              </div>

              <div className="grid gap-5 px-5 py-4 lg:grid-cols-[1.4fr_1fr]">
                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-bold text-muted">
                    <span className="font-black text-ink">{order.customerName}</span>
                    <a href={`tel:${order.phone}`} className="flex items-center gap-1 hover:text-primary" dir="ltr">
                      <Phone className="h-3.5 w-3.5" /> {order.phone}
                    </a>
                    <span className="flex items-center gap-1">
                      <Bike className="h-3.5 w-3.5" /> {order.address}
                    </span>
                  </div>
                  <ul className="space-y-1.5 rounded-xl bg-surface-low px-4 py-3 text-xs font-bold">
                    {order.items.map((item) => (
                      <li key={item.name} className="flex justify-between gap-3">
                        <span>
                          <b className="text-primary">{item.qty}×</b> {item.name}
                        </span>
                        <span className="text-muted">{money(item.price * item.qty)}</span>
                      </li>
                    ))}
                  </ul>
                  {order.note && (
                    <p className="mt-2 rounded-lg bg-warning-soft px-3 py-2 text-[11px] font-bold text-warning">
                      ملاحظة: {order.note}
                    </p>
                  )}
                </div>

                <div className="flex flex-col justify-center gap-2">
                  <div className="text-[11px] font-extrabold text-muted">تحديث حالة الطلب</div>
                  <div className="flex flex-wrap gap-2">
                    {order.status === 'new' && (
                      <>
                        <button
                          type="button"
                          onClick={() => change(order.id, 'preparing', 'تم قبول الطلب وبدأ التحضير')}
                          className="btn btn-primary btn-sm"
                        >
                          <Check className="h-3.5 w-3.5" /> قبول الطلب
                        </button>
                        <button
                          type="button"
                          onClick={() => change(order.id, 'rejected', 'تم رفض الطلب')}
                          className="btn btn-ghost btn-sm text-danger hover:border-danger"
                        >
                          <X className="h-3.5 w-3.5" /> رفض
                        </button>
                      </>
                    )}
                    {order.status === 'preparing' && (
                      <button
                        type="button"
                        onClick={() => change(order.id, 'readyForPickup', 'الطلب جاهز — تم إبلاغ المناديب')}
                        className="btn btn-primary btn-sm"
                      >
                        <PackageCheck className="h-3.5 w-3.5" /> جاهز للاستلام
                      </button>
                    )}
                    {order.status === 'readyForPickup' && (
                      <span className="pill bg-warning-soft text-warning">
                        <Bike className="h-3.5 w-3.5" /> بانتظار مندوب يستلم الطلب
                      </span>
                    )}
                    {order.status === 'onway' && (
                      <Link to={`/track/${order.id}`} className="pill bg-indigo-soft text-indigo hover:underline">
                        <Bike className="h-3.5 w-3.5" /> مع {order.courierName ?? 'المندوب'} · {order.courierProgress ?? 0}%
                      </Link>
                    )}
                    {['delivered', 'rejected'].includes(order.status) && (
                      <span className="pill bg-surface-low text-muted">
                        <ChefHat className="h-3.5 w-3.5" /> {statusMeta[order.status].label}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => showToast('تم إرسال الطلب للطباعة', 'info')}
                      className="btn btn-ghost btn-sm"
                    >
                      <Printer className="h-3.5 w-3.5" /> طباعة
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
