import { useMemo, useState } from 'react'
import { Search, Shield, UserRound, Users } from 'lucide-react'
import { PageHeader } from '../../components/DashboardLayout'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { initial } from '../../lib/format'

type Filter = 'all' | 'عميل' | 'مطعم' | 'Super Admin'

export function AdminUsersPage() {
  const { users } = useData()
  const { showToast } = useToast()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const visible = useMemo(
    () =>
      users.filter((user) => {
        const matchesFilter = filter === 'all' || user.role === filter
        const matchesQuery =
          !query.trim() || user.name.includes(query.trim()) || user.email.toLowerCase().includes(query.trim().toLowerCase())
        return matchesFilter && matchesQuery
      }),
    [users, filter, query],
  )

  const roleTone = (role: string) => {
    if (role === 'Super Admin') return 'bg-indigo-soft text-indigo'
    if (role === 'مطعم') return 'bg-warning-soft text-warning'
    return 'bg-primary-soft text-primary'
  }

  return (
    <div>
      <PageHeader title="المستخدمون" subtitle={`${users.length} مستخدم مسجل على المنصة`} />

      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        {[
          { label: 'العملاء', value: users.filter((user) => user.role === 'عميل').length, Icon: UserRound },
          { label: 'مدراء المطاعم', value: users.filter((user) => user.role === 'مطعم').length, Icon: Users },
          { label: 'إدارة المنصة', value: users.filter((user) => user.role === 'Super Admin').length, Icon: Shield },
        ].map(({ label, value, Icon }) => (
          <div key={label} className="card flex items-center gap-3 p-4">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-surface-low text-indigo">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <div className="text-lg font-black">{value}</div>
              <div className="text-[11px] font-extrabold text-muted">{label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ابحث بالاسم أو البريد..."
            className="input pe-10"
          />
        </div>
        <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-xl border border-line bg-surface-white p-1">
          {(['all', 'عميل', 'مطعم', 'Super Admin'] as Filter[]).map((entry) => (
            <button
              key={entry}
              type="button"
              onClick={() => setFilter(entry)}
              className={`shrink-0 rounded-lg px-3.5 py-1.5 text-[11px] font-extrabold transition ${
                filter === entry ? 'bg-indigo text-white' : 'text-muted hover:text-ink'
              }`}
            >
              {entry === 'all' ? 'الكل' : entry}
            </button>
          ))}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="table-wrap">
          <table className="data-table min-w-[680px]">
            <thead>
              <tr>
                <th>المستخدم</th>
                <th>البريد الإلكتروني</th>
                <th>الدور</th>
                <th>الطلبات</th>
                <th>الحالة</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {visible.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-primary-container text-[11px] font-black text-white">
                        {initial(user.name)}
                      </span>
                      <span className="text-xs font-black">{user.name}</span>
                    </div>
                  </td>
                  <td className="text-xs text-muted" dir="ltr">
                    {user.email}
                  </td>
                  <td>
                    <span className={`pill ${roleTone(user.role)}`}>{user.role}</span>
                  </td>
                  <td className="text-xs">{user.orders}</td>
                  <td>
                    <span
                      className={`pill ${
                        user.status === 'نشط' ? 'bg-positive-soft text-positive' : 'bg-danger-soft text-danger'
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => showToast(`تم فتح ملف ${user.name}`, 'info')}
                      className="btn btn-ghost btn-sm"
                    >
                      عرض
                    </button>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-xs font-bold text-muted">
                    لا يوجد مستخدمون مطابقون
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
