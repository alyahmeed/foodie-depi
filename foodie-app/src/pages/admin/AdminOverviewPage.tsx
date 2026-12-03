import { useMemo } from 'react'
import {
  ArrowUpRight,
  Banknote,
  Inbox,
  Store,
  TrendingUp,
  UserRound,
  Users,
  UtensilsCrossed,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/DashboardLayout'
import { useData } from '../../context/DataContext'
import { money } from '../../lib/format'

const weeks = [
  { label: 'السبت', value: 42 },
  { label: 'الأحد', value: 58 },
  { label: 'الاثنين', value: 47 },
  { label: 'الثلاثاء', value: 71 },
  { label: 'الأربعاء', value: 63 },
  { label: 'الخميس', value: 88 },
  { label: 'الجمعة', value: 96 },
]

export function AdminOverviewPage() {
  const { platformRestaurants, orders, users, joinRequests } = useData()

  const revenue = useMemo(
    () => orders.filter((order) => order.status === 'delivered').reduce((sum, order) => sum + order.total, 0),
    [orders],
  )
  const activeRestaurants = platformRestaurants.filter((entry) => entry.status === 'active').length
  const maxWeek = Math.max(...weeks.map((week) => week.value))

  const stats = [
    { label: 'إجمالي المطاعم', value: String(platformRestaurants.length), caption: `${activeRestaurants} نشط`, Icon: Store, tone: 'bg-indigo-soft text-indigo' },
    { label: 'المستخدمون', value: String(users.length), caption: 'عملاء ومدراء', Icon: Users, tone: 'bg-primary-soft text-primary' },
    { label: 'إيرادات المنصة', value: money(revenue), caption: 'من الطلبات المكتملة', Icon: Banknote, tone: 'bg-positive-soft text-positive' },
    { label: 'طلبات الانضمام', value: String(joinRequests.length), caption: 'بانتظار المراجعة', Icon: Inbox, tone: 'bg-warning-soft text-warning' },
  ]

  return (
    <div>
      <PageHeader
        title="نظرة عامة على المنصة"
        subtitle="أداء Foodie اليوم ومؤشرات النمو"
        action={
          <Link to="/admin/requests" className="btn btn-primary btn-sm">
            طلبات الانضمام <ArrowUpRight className="h-4 w-4" />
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
        <section className="card p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-black">الطلبات خلال الأسبوع</h2>
              <p className="mt-0.5 text-[11px] font-bold text-muted">إجمالي الطلبات اليومية على المنصة</p>
            </div>
            <span className="pill bg-positive-soft text-positive">
              <TrendingUp className="h-3.5 w-3.5" /> +18%
            </span>
          </div>
          <div className="flex h-48 items-end justify-between gap-2 sm:gap-4">
            {weeks.map((week) => (
              <div key={week.label} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-[10px] font-black text-muted">{week.value}</span>
                <div className="flex w-full flex-1 items-end">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-indigo to-indigo/50 transition-all hover:from-primary-container hover:to-primary-container/60"
                    style={{ height: `${(week.value / maxWeek) * 100}%` }}
                  />
                </div>
                <span className="text-[10px] font-extrabold text-muted">{week.label}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="space-y-5">
          <section className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-black">أحدث طلبات الانضمام</h2>
              <Link to="/admin/requests" className="text-[11px] font-extrabold text-indigo hover:underline">
                الكل
              </Link>
            </div>
            <div className="space-y-3">
              {joinRequests.slice(0, 3).map((request) => (
                <div key={request.id} className="flex items-center gap-3 rounded-xl bg-surface-low p-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface-white text-lg">{request.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-black">{request.name}</div>
                    <div className="text-[10px] font-bold text-muted">{request.owner}</div>
                  </div>
                  <Link to="/admin/requests" className="text-[10px] font-extrabold text-indigo">
                    مراجعة
                  </Link>
                </div>
              ))}
              {joinRequests.length === 0 && <p className="text-xs font-bold text-muted">لا توجد طلبات جديدة.</p>}
            </div>
          </section>

          <section className="card p-5">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-black">
              <UserRound className="h-4 w-4 text-indigo" /> أفضل المطاعم
            </h2>
            <div className="space-y-3">
              {[...platformRestaurants]
                .sort((a, b) => b.rating - a.rating)
                .slice(0, 4)
                .map((restaurant, index) => (
                  <div key={restaurant.id} className="flex items-center gap-3">
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-indigo-soft text-[11px] font-black text-indigo">
                      {index + 1}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-xs font-extrabold">{restaurant.name}</span>
                    <span className="flex items-center gap-1 text-[11px] font-black text-warning">
                      <UtensilsCrossed className="h-3 w-3" /> {restaurant.rating}
                    </span>
                  </div>
                ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
