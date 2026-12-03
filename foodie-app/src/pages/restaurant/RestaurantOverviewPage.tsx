import { useMemo } from 'react'
import {
  ArrowUpRight,
  Banknote,
  ChefHat,
  ClipboardList,
  Star,
  TrendingUp,
  UtensilsCrossed,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/DashboardLayout'
import { StatusBadge } from '../../components/StatusBadge'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { money } from '../../lib/format'

export function RestaurantOverviewPage() {
  const { user } = useAuth()
  const { orders, menuItems } = useData()
  const restaurantId = user?.restaurantId ?? 'r1'

  const restaurantOrders = useMemo(
    () => orders.filter((order) => order.restaurantId === restaurantId),
    [orders, restaurantId],
  )

  const newOrders = restaurantOrders.filter((order) => order.status === 'new')
  const activeOrders = restaurantOrders.filter((order) => ['new', 'preparing', 'readyForPickup', 'onway'].includes(order.status))
  const delivered = restaurantOrders.filter((order) => order.status === 'delivered')
  const revenue = delivered.reduce((sum, order) => sum + order.total, 0)
  const menu = menuItems.filter((item) => item.restaurantId === restaurantId)

  const stats = [
    { label: 'طلبات اليوم', value: String(restaurantOrders.length), caption: 'كل الطلبات المسجلة', Icon: ClipboardList, tone: 'bg-primary-soft text-primary' },
    { label: 'طلبات جديدة', value: String(newOrders.length), caption: 'تحتاج تأكيد الآن', Icon: ChefHat, tone: 'bg-warning-soft text-warning' },
    { label: 'إيرادات مكتملة', value: money(revenue), caption: `${delivered.length} طلب تم توصيله`, Icon: Banknote, tone: 'bg-positive-soft text-positive' },
    { label: 'تقييم المطعم', value: '4.8', caption: 'من 320 تقييم', Icon: Star, tone: 'bg-indigo-soft text-indigo' },
  ]

  const topItems = useMemo(() => {
    const counts = new Map<string, number>()
    restaurantOrders.forEach((order) => {
      order.items.forEach((item) => {
        counts.set(item.name, (counts.get(item.name) ?? 0) + item.qty)
      })
    })
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name, qty]) => ({ name, qty }))
  }, [restaurantOrders])

  return (
    <div>
      <PageHeader
        title={`أهلًا، ${user?.name ?? 'مدير المطعم'} 👋`}
        subtitle="نظرة سريعة على أداء مطعمك اليوم"
        action={
          <Link to="/restaurant-dashboard/orders" className="btn btn-primary btn-sm">
            إدارة الطلبات <ArrowUpRight className="h-4 w-4" />
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, caption, Icon, tone }) => (
          <div key={label} className="card p-5">
            <div className="flex items-start justify-between">
              <span className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}>
                <Icon className="h-5 w-5" />
              </span>
              <TrendingUp className="h-4 w-4 text-positive" />
            </div>
            <div className="mt-4 text-2xl font-black">{value}</div>
            <div className="text-xs font-extrabold text-muted">{label}</div>
            <div className="mt-1 text-[10px] font-bold text-muted/80">{caption}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid items-start gap-5 xl:grid-cols-[1.6fr_1fr]">
        <section className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <div>
              <h2 className="text-sm font-black">أحدث الطلبات</h2>
              <p className="mt-0.5 text-[11px] font-bold text-muted">آخر الطلبات الواردة لمطعمك</p>
            </div>
            <Link to="/restaurant-dashboard/orders" className="text-[11px] font-extrabold text-primary hover:underline">
              عرض الكل
            </Link>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>رقم الطلب</th>
                  <th>العميل</th>
                  <th>الإجمالي</th>
                  <th>الحالة</th>
                  <th>الوقت</th>
                </tr>
              </thead>
              <tbody>
                {restaurantOrders.slice(0, 5).map((order) => (
                  <tr key={order.id}>
                    <td className="font-black text-primary">#{order.id}</td>
                    <td>{order.customerName}</td>
                    <td className="font-black">{money(order.total)}</td>
                    <td>
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="text-xs text-muted">{order.createdAt}</td>
                  </tr>
                ))}
                {restaurantOrders.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-xs text-muted">
                      لا توجد طلبات بعد
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <div className="space-y-5">
          <section className="card p-5">
            <h2 className="mb-3 text-sm font-black">الأكثر طلبًا</h2>
            <div className="space-y-3">
              {topItems.map((item, index) => (
                <div key={item.name} className="flex items-center gap-3">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-primary-soft text-[11px] font-black text-primary">
                    {index + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-xs font-extrabold">{item.name}</span>
                  <span className="pill bg-surface-low text-muted">{item.qty} طلب</span>
                </div>
              ))}
              {topItems.length === 0 && <p className="text-xs font-bold text-muted">لا توجد بيانات كافية بعد.</p>}
            </div>
          </section>

          <section className="card p-5">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-black">
              <UtensilsCrossed className="h-4 w-4 text-primary-container" /> حالة المنيو
            </h2>
            <div className="space-y-2 text-xs font-bold text-muted">
              <div className="flex justify-between">
                <span>إجمالي الأصناف</span>
                <b className="text-ink">{menu.length}</b>
              </div>
              <div className="flex justify-between">
                <span>متاح للطلب</span>
                <b className="text-positive">{menu.filter((item) => item.available).length}</b>
              </div>
              <div className="flex justify-between">
                <span>غير متاح</span>
                <b className="text-danger">{menu.filter((item) => !item.available).length}</b>
              </div>
            </div>
            <Link to="/restaurant-dashboard/menu" className="btn btn-ghost btn-sm mt-4 w-full">
              إدارة المنيو
            </Link>
          </section>

          <section className="rounded-card bg-gradient-to-l from-primary-container to-rose-500 p-5 text-white">
            <h2 className="text-sm font-black">الطلبات النشطة</h2>
            <p className="mt-1 text-[11px] font-bold text-white/85">
              لديك {activeOrders.length} طلب قيد التنفيذ الآن. تابعها واضغط على تحديث الحالة.
            </p>
            <Link to="/restaurant-dashboard/orders" className="btn btn-sm mt-4 w-full bg-white text-primary hover:bg-white/90">
              متابعة الآن
            </Link>
          </section>
        </div>
      </div>
    </div>
  )
}
