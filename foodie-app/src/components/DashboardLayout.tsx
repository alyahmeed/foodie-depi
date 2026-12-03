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

  const sidebarBg = isAdmin ? 'bg-[#1E1B4B]' : 'bg-ink'
  const activeBg = isAdmin ? 'bg-indigo' : 'bg-primary-container'

  return (
    <div className="min-h-screen bg-canvas lg:grid lg:grid-cols-[252px_minmax(0,1fr)]">
      <aside className={`${sidebarBg} flex flex-col text-white lg:sticky lg:top-0 lg:h-screen`}>
        <div className="flex items-center justify-between px-4 pb-2 pt-4 lg:px-5">
          <Link to={isAdmin ? '/admin' : '/restaurant-dashboard'} className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-primary-container">
              <UtensilsCrossed className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-xl font-black tracking-tight">
                Foodie<span className="text-primary-container">.</span>
              </span>
              <span className="block text-[10px] font-bold text-white/55">
                {isAdmin ? 'لوحة المنصة' : 'لوحة المطعم'}
              </span>
            </span>
          </Link>
          <Link
            to="/"
            className="rounded-lg bg-white/10 px-3 py-1.5 text-[10px] font-extrabold text-white/80 transition hover:bg-white/20"
          >
            الموقع
          </Link>
        </div>

        <nav className="no-scrollbar flex gap-1 overflow-x-auto px-3 py-3 lg:flex-col lg:overflow-visible lg:py-5">
          <div className="hidden px-2 pb-1 text-[10px] font-extrabold text-white/35 lg:block">
            {isAdmin ? 'الإدارة العامة' : 'إدارة المطعم'}
          </div>
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-extrabold transition ${
                  isActive ? `${activeBg} text-white` : 'text-white/60 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <item.icon className="h-[18px] w-[18px]" />
              <span className="whitespace-nowrap">{item.label}</span>
              {item.badge ? (
                <span className="ms-auto grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-[10px] font-black text-ink">
                  {item.badge}
                </span>
              ) : null}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto hidden border-t border-white/10 p-4 lg:block">
          <div className="mb-3 flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-xs font-black">
              {initial(user?.name ?? '')}
            </div>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-xs font-extrabold">{user?.name}</div>
              <div className="text-[10px] font-bold text-white/50">{user ? roleLabel[user.role] : ''}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              logout()
              navigate('/login')
            }}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 py-2 text-[11px] font-extrabold text-white/70 transition hover:border-white/30 hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" /> تسجيل الخروج
          </button>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="flex h-16 items-center gap-3 border-b border-line bg-surface-white px-5 sm:px-8">
          <div className="leading-tight">
            <div className="text-sm font-black">{isAdmin ? 'لوحة Super Admin' : 'لوحة تحكم المطعم'}</div>
            <div className="text-[11px] font-bold text-muted">
              {isAdmin ? 'إدارة منصة Foodie والمطاعم والمستخدمين' : 'برجر ستيشن — إدارة الطلبات والمنيو'}
            </div>
          </div>
          <div className="ms-auto flex items-center gap-2">
            <button
              type="button"
              aria-label="إشعارات"
              className="grid h-9 w-9 place-items-center rounded-lg border border-line text-muted transition hover:border-primary-container hover:text-primary"
            >
              <Bell className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                logout()
                navigate('/login')
              }}
              aria-label="تسجيل الخروج"
              className="grid h-9 w-9 place-items-center rounded-lg border border-line text-muted transition hover:border-danger hover:text-danger lg:hidden"
            >
              <LogOut className="h-4 w-4" />
            </button>
            <div className="hidden items-center gap-2 rounded-full bg-surface-low py-1 pe-3 ps-1 sm:flex">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-primary-container text-[11px] font-black text-white">
                {initial(user?.name ?? '')}
              </span>
              <span className="text-[11px] font-extrabold">{user?.name}</span>
            </div>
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
        <h1 className="text-2xl font-black tracking-tight">{title}</h1>
        {subtitle && <p className="mt-1 text-xs font-bold text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}
