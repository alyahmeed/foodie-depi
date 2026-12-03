import type { ReactNode } from 'react'
import {
  Bell,
  Bike,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Settings,
  Store,
  Users,
  UtensilsCrossed,
  Inbox,
} from 'lucide-react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { roleLabel, useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { initial } from '../lib/format'
import { LogoMark, Wordmark } from './Logo'

type Variant = 'restaurant' | 'admin'

interface NavItem {
  to: string
  label: string
  icon: typeof LayoutDashboard
  end?: boolean
  badge?: number
}

export function DashboardLayout({ variant }: { variant: Variant }) {
  const { user, logout } = useAuth()
  const { orders, joinRequests } = useData()
  const navigate = useNavigate()

  const isAdmin = variant === 'admin'
  const newOrders = orders.filter((order) => order.restaurantId === 'r1' && order.status === 'new').length

  const nav: NavItem[] = isAdmin
    ? [
        { to: '/admin', label: 'نظرة عامة', icon: LayoutDashboard, end: true },
        { to: '/admin/restaurants', label: 'المطاعم', icon: Store },
        { to: '/admin/users', label: 'المستخدمون', icon: Users },
        { to: '/admin/couriers', label: 'المناديب', icon: Bike },
        { to: '/admin/requests', label: 'طلبات الانضمام', icon: Inbox, badge: joinRequests.length },
      ]
    : [
        { to: '/restaurant-dashboard', label: 'نظرة عامة', icon: LayoutDashboard, end: true },
        { to: '/restaurant-dashboard/orders', label: 'الطلبات', icon: ClipboardList, badge: newOrders },
        { to: '/restaurant-dashboard/menu', label: 'المنيو', icon: UtensilsCrossed },
        { to: '/restaurant-dashboard/branches', label: 'الفروع', icon: Store },
        { to: '/restaurant-dashboard/settings', label: 'الإعدادات', icon: Settings },
      ]

  const home = isAdmin ? '/admin' : '/restaurant-dashboard'
  const signOut = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-canvas lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <aside className="flex flex-col border-b border-line bg-surface-white lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-e">
        <div className="flex h-16 items-center justify-between px-5">
          <Link to={home} className="flex items-center gap-2" aria-label="الرئيسية">
            <LogoMark className="h-8 w-8" />
            <span className="leading-none">
              <Wordmark className="text-lg" />
              <span className="mt-1 block text-[11px] text-muted">{isAdmin ? 'إدارة المنصة' : 'لوحة المطعم'}</span>
            </span>
          </Link>
          <Link to="/" className="text-xs text-muted transition-colors hover:text-ink">
            الموقع
          </Link>
        </div>

        <nav className="no-scrollbar flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible lg:pt-4">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                  isActive ? 'bg-primary-soft font-semibold text-primary' : 'text-muted hover:bg-surface-low hover:text-ink'
                }`
              }
            >
              <item.icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
              <span className="whitespace-nowrap">{item.label}</span>
              {item.badge ? (
                <span className="ms-auto grid h-5 min-w-5 place-items-center rounded-full bg-primary-container px-1.5 text-[11px] font-semibold text-white">
                  {item.badge}
                </span>
              ) : null}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto hidden border-t border-line p-4 lg:block">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-soft text-sm font-semibold text-primary">
              {initial(user?.name ?? '')}
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <div className="truncate text-sm font-semibold">{user?.name}</div>
              <div className="text-xs text-muted">{user ? roleLabel[user.role] : ''}</div>
            </div>
            <button
              type="button"
              onClick={signOut}
              aria-label="تسجيل الخروج"
              title="تسجيل الخروج"
              className="grid h-8 w-8 place-items-center rounded-lg text-muted transition-colors hover:bg-danger-soft hover:text-danger"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="flex h-16 items-center gap-3 border-b border-line bg-surface-white px-5 sm:px-8">
          <div className="leading-tight">
            <div className="text-sm font-semibold">{isAdmin ? 'Foodie — إدارة المنصة' : 'برجر ستيشن'}</div>
            <div className="text-xs text-muted">
              {isAdmin ? 'المطاعم والمستخدمين والمناديب' : 'الطلبات والمنيو والفروع'}
            </div>
          </div>
          <div className="ms-auto flex items-center gap-1">
            <button
              type="button"
              aria-label="الإشعارات"
              className="grid h-9 w-9 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-low hover:text-ink"
            >
              <Bell className="h-[18px] w-[18px]" />
            </button>
            <button
              type="button"
              onClick={signOut}
              aria-label="تسجيل الخروج"
              className="grid h-9 w-9 place-items-center rounded-lg text-muted transition-colors hover:bg-danger-soft hover:text-danger lg:hidden"
            >
              <LogOut className="h-[18px] w-[18px]" />
            </button>
          </div>
        </header>

        <main className="px-5 py-6 sm:px-8 sm:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle?: string
  action?: ReactNode
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}
