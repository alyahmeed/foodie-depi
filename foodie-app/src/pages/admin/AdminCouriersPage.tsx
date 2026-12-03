import { useCallback, useEffect, useMemo, useState } from 'react'
import { Bike, CheckCircle2, PackageCheck, Phone, RefreshCw, Star, Wallet } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/DashboardLayout'
import { StarRating } from '../../components/delivery/StarRating'
import { EmptyState } from '../../components/EmptyState'
import { useData } from '../../context/DataContext'
import { api } from '../../lib/api'
import { initial, money } from '../../lib/format'
import type { CourierStats } from '../../types'

export function AdminCouriersPage() {
  const { orders } = useData()
  const [couriers, setCouriers] = useState<CourierStats[]>([])
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      setCouriers(await api.getCouriers())
      setError('')
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'تعذّر تحميل المناديب')
    }
  }, [])

  useEffect(() => {
    void load()
    const timer = window.setInterval(() => void load(), 8000)
    return () => window.clearInterval(timer)
  }, [load])

  const waiting = useMemo(
    () => orders.filter((order) => order.status === 'readyForPickup' && !order.courierId),
    [orders],
  )

  const totals = useMemo(
    () => ({
      onTrip: couriers.filter((courier) => courier.activeOrderId).length,
      delivered: couriers.reduce((sum, courier) => sum + courier.delivered, 0),
      earnings: couriers.reduce((sum, courier) => sum + courier.earnings, 0),
    }),
    [couriers],
  )

  return (
    <div>
      <PageHeader
        title="أسطول التوصيل"
        subtitle={`${couriers.length} مندوب مسجّل — ${totals.onTrip} في رحلة توصيل الآن`}
        action={
          <button type="button" onClick={() => void load()} className="btn btn-ghost btn-sm">
            <RefreshCw className="h-3.5 w-3.5" /> تحديث
          </button>
        }
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'في الطريق الآن', value: totals.onTrip, Icon: Bike, tone: 'text-indigo bg-indigo-soft' },
          { label: 'طلبات تنتظر مندوب', value: waiting.length, Icon: PackageCheck, tone: 'text-warning bg-warning-soft' },
          { label: 'توصيلات مكتملة', value: totals.delivered, Icon: CheckCircle2, tone: 'text-positive bg-positive-soft' },
          { label: 'مستحقات المناديب', value: money(totals.earnings), Icon: Wallet, tone: 'text-primary bg-primary-soft' },
        ].map(({ label, value, Icon, tone }) => (
          <div key={label} className="card flex items-center gap-3 p-4">
            <span className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}>
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <div className="text-lg font-black">{value}</div>
              <div className="text-[11px] font-extrabold text-muted">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {error ? (
        <EmptyState icon={<Bike className="h-7 w-7" />} title="تعذّر تحميل المناديب" text={error} />
      ) : couriers.length === 0 ? (
        <EmptyState icon={<Bike className="h-7 w-7" />} title="لا يوجد مناديب بعد" />
      ) : (
        <div className="card table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>المندوب</th>
                <th>الحالة</th>
                <th>التوصيلات</th>
                <th>التقييم</th>
                <th>المستحقات</th>
              </tr>
            </thead>
            <tbody>
              {couriers.map((courier) => (
                <tr key={courier.id}>
                  <td>
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-indigo text-xs font-black text-white">
                        {initial(courier.name)}
                      </span>
                      <div className="leading-tight">
                        <div className="font-black">{courier.name}</div>
                        {courier.phone && (
                          <a href={`tel:${courier.phone}`} dir="ltr" className="flex items-center gap-1 text-[11px] font-bold text-muted">
                            <Phone className="h-3 w-3" /> {courier.phone}
                          </a>
                        )}
                      </div>
                    </div>
                  </td>
                  <td>
                    {courier.activeOrderId ? (
                      <div className="min-w-[160px]">
                        <Link to={`/track/${courier.activeOrderId}`} className="pill bg-indigo-soft text-indigo hover:underline">
                          <Bike className="h-3.5 w-3.5" /> يوصّل #{courier.activeOrderId}
                        </Link>
                        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-low">
                          <div className="h-full rounded-full bg-indigo transition-all" style={{ width: `${courier.activeProgress}%` }} />
                        </div>
                      </div>
                    ) : (
                      <span className="pill bg-positive-soft text-positive">متفرغ</span>
                    )}
                  </td>
                  <td className="font-black">{courier.delivered}</td>
                  <td>
                    {courier.rating ? (
                      <div className="flex items-center gap-1.5">
                        <StarRating value={Math.round(courier.rating)} size="sm" />
                        <span className="text-xs font-black">{courier.rating}</span>
                        <span className="text-[10px] font-bold text-muted">({courier.ratingsCount})</span>
                      </div>
                    ) : (
                      <span className="flex items-center gap-1 text-[11px] font-bold text-muted">
                        <Star className="h-3.5 w-3.5" /> لا يوجد
                      </span>
                    )}
                  </td>
                  <td className="font-black text-positive">{money(courier.earnings)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
