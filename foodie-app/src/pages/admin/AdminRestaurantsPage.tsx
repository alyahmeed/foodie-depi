import { useMemo, useState } from 'react'
import { Ban, CheckCircle2, Search, Store } from 'lucide-react'
import { PageHeader } from '../../components/DashboardLayout'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { money } from '../../lib/format'

type Filter = 'all' | 'active' | 'suspended'

export function AdminRestaurantsPage() {
  const { platformRestaurants, toggleRestaurantStatus, orders } = useData()
  const { showToast } = useToast()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const visible = useMemo(() => {
    return platformRestaurants.filter((restaurant) => {
      const matchesFilter = filter === 'all' || restaurant.status === filter
      const matchesQuery =
        !query.trim() ||
        restaurant.name.includes(query.trim()) ||
        restaurant.owner.includes(query.trim())
      return matchesFilter && matchesQuery
    })
  }, [platformRestaurants, filter, query])

  return (
    <div>
      <PageHeader title="إدارة المطاعم" subtitle={`${platformRestaurants.length} مطعم وسلسلة على المنصة`} />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ابحث باسم المطعم أو المالك..."
            className="input pe-10"
          />
        </div>
        <div className="flex gap-1 rounded-xl border border-line bg-surface-white p-1">
          {[
            { id: 'all' as Filter, label: 'الكل' },
            { id: 'active' as Filter, label: 'نشط' },
            { id: 'suspended' as Filter, label: 'موقوف' },
          ].map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => setFilter(entry.id)}
              className={`rounded-lg px-3.5 py-1.5 text-[11px] font-extrabold transition ${
                filter === entry.id ? 'bg-indigo text-white' : 'text-muted hover:text-ink'
              }`}
            >
              {entry.label}
            </button>
          ))}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="table-wrap">
          <table className="data-table min-w-[760px]">
            <thead>
              <tr>
                <th>المطعم</th>
                <th>المالك</th>
                <th>الفروع</th>
                <th>التقييم</th>
                <th>رسوم التوصيل</th>
                <th>الطلبات</th>
                <th>الحالة</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {visible.map((restaurant) => {
                const restaurantOrders = orders.filter((order) => order.restaurantId === restaurant.id).length
                return (
                  <tr key={restaurant.id}>
                    <td>
                      <div className="flex items-center gap-2.5">
                        <img
                          src={restaurant.image}
                          alt=""
                          className="h-9 w-9 rounded-lg object-cover"
                          loading="lazy"
                        />
                        <div>
                          <div className="text-xs font-black">{restaurant.name}</div>
                          <div className="line-clamp-1 text-[10px] font-bold text-muted">{restaurant.cuisine}</div>
                        </div>
                      </div>
                    </td>
                    <td className="text-xs">{restaurant.owner}</td>
                    <td className="text-xs">{restaurant.branches}</td>
                    <td className="text-xs font-black text-warning">{restaurant.rating}</td>
                    <td className="text-xs">{restaurant.deliveryFee === 0 ? 'مجاني' : money(restaurant.deliveryFee)}</td>
                    <td className="text-xs">{restaurantOrders}</td>
                    <td>
                      <span
                        className={`pill ${
                          restaurant.status === 'active'
                            ? 'bg-positive-soft text-positive'
                            : 'bg-danger-soft text-danger'
                        }`}
                      >
                        {restaurant.status === 'active' ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : (
                          <Ban className="h-3.5 w-3.5" />
                        )}
                        {restaurant.status === 'active' ? 'نشط' : 'موقوف'}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => {
                          toggleRestaurantStatus(restaurant.id)
                          showToast(
                            restaurant.status === 'active'
                              ? `تم إيقاف «${restaurant.name}» مؤقتًا`
                              : `تم تفعيل «${restaurant.name}»`,
                            restaurant.status === 'active' ? 'info' : 'success',
                          )
                        }}
                        className={`btn btn-sm ${
                          restaurant.status === 'active'
                            ? 'btn-ghost text-danger hover:border-danger'
                            : 'btn-primary'
                        }`}
                      >
                        {restaurant.status === 'active' ? 'إيقاف' : 'تفعيل'}
                      </button>
                    </td>
                  </tr>
                )
              })}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center">
                    <Store className="mx-auto mb-2 h-7 w-7 text-muted" />
                    <span className="text-xs font-bold text-muted">لا توجد مطاعم مطابقة</span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
