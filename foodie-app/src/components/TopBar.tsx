import { useState } from 'react'
import { ChevronDown, LayoutDashboard, LogOut, MapPin, Menu, ShoppingBag, X } from 'lucide-react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { roleHome, roleLabel, useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { initial } from '../lib/format'
import { Logo } from './Logo'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm font-extrabold transition ${
    isActive ? 'bg-primary-soft text-primary' : 'text-muted hover:text-ink'
  }`

export function TopBar() {
  const { user, logout } = useAuth()
  const { count, openCart } = useCart()
  const location = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const goToRestaurants = () => {
    setMenuOpen(false)
    if (location.pathname === '/') {
      document.getElementById('restaurants')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      navigate('/')
      window.setTimeout(() => {
        document.getElementById('restaurants')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 120)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface-white/90 backdrop-blur-xl">
      <div className="container-page flex h-[70px] items-center gap-3 sm:gap-4">
        <Logo />

        <button
          type="button"
          className="hidden items-center gap-1.5 rounded-full bg-surface-low px-3 py-2 text-xs font-bold text-ink transition hover:bg-surface-container md:flex"
        >
          <MapPin className="h-4 w-4 text-primary-container" />
          التوصيل إلى: المعادي، القاهرة
          <ChevronDown className="h-3.5 w-3.5 text-muted" />
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          <NavLink to="/" end className={navLinkClass}>
            الرئيسية
          </NavLink>
          <button
            type="button"
            onClick={goToRestaurants}
            className="rounded-lg px-3 py-2 text-sm font-extrabold text-muted transition hover:text-ink"
          >
            المطاعم
          </button>
          <NavLink to="/orders" className={navLinkClass}>
            طلباتي
          </NavLink>
          <NavLink to="/track" className={navLinkClass}>
            تتبع طلب
          </NavLink>
        </nav>

        <div className="ms-auto flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={openCart}
            aria-label="سلة الطلب"
            className="relative grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface-white text-ink transition hover:border-primary-container hover:text-primary sm:h-11 sm:w-11"
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -start-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full border-2 border-white bg-primary-container px-1 text-[10px] font-black text-white">
                {count}
              </span>
            )}
          </button>

          {user && user.role !== 'customer' && (
            <Link
              to={roleHome[user.role]}
              className="hidden items-center gap-1.5 rounded-xl bg-ink px-3.5 py-2.5 text-xs font-extrabold text-white transition hover:bg-black md:inline-flex"
            >
              <LayoutDashboard className="h-4 w-4" /> لوحة التحكم
            </Link>
          )}

          {user ? (
            <div className="flex items-center gap-2">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-primary-container text-sm font-black text-white ring-2 ring-white">
                {initial(user.name)}
              </div>
              <div className="hidden leading-tight sm:block">
                <div className="text-xs font-extrabold">{user.name}</div>
                <div className="text-[10px] font-bold text-muted">{roleLabel[user.role]}</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  logout()
                  navigate(roleHome.customer)
                }}
                aria-label="تسجيل الخروج"
                className="hidden h-9 w-9 place-items-center rounded-lg text-muted transition hover:bg-danger-soft hover:text-danger sm:grid"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm hidden sm:inline-flex">
              تسجيل الدخول
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label="القائمة"
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface-white text-ink transition hover:border-primary-container hover:text-primary lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-line bg-surface-white lg:hidden">
          <div className="container-page flex flex-col gap-1 py-3">
            <span className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-muted">
              <MapPin className="h-3.5 w-3.5 text-primary-container" /> التوصيل إلى المعادي، القاهرة
            </span>
            <NavLink to="/" end onClick={() => setMenuOpen(false)} className={navLinkClass}>
              الرئيسية
            </NavLink>
            <button type="button" onClick={goToRestaurants} className="rounded-lg px-3 py-2 text-start text-sm font-extrabold text-muted">
              المطاعم
            </button>
            <NavLink to="/orders" onClick={() => setMenuOpen(false)} className={navLinkClass}>
              طلباتي
            </NavLink>
            <NavLink to="/track" onClick={() => setMenuOpen(false)} className={navLinkClass}>
              تتبع طلب
            </NavLink>
            <div className="my-2 h-px bg-line" />
            <div className="mt-2 flex items-center gap-2 px-2">
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    logout()
                    setMenuOpen(false)
                    navigate(roleHome.customer)
                  }}
                  className="btn btn-ghost btn-sm flex-1"
                >
                  <LogOut className="h-3.5 w-3.5" /> تسجيل الخروج
                </button>
              ) : (
                <Link to="/login" onClick={() => setMenuOpen(false)} className="btn btn-primary btn-sm flex-1">
                  تسجيل الدخول
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
