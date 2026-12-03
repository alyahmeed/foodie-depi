import { useState } from 'react'
import { LayoutDashboard, LogOut, MapPin, Menu, ShoppingBag, X } from 'lucide-react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { roleHome, roleLabel, useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { initial } from '../lib/format'
import { Logo } from './Logo'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `relative px-1 py-2 text-sm transition-colors ${
    isActive
      ? 'font-semibold text-ink after:absolute after:inset-x-0 after:-bottom-[13px] after:h-0.5 after:rounded-full after:bg-primary-container'
      : 'text-muted hover:text-ink'
  }`

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2.5 text-sm ${isActive ? 'bg-surface-low font-semibold text-ink' : 'text-muted'}`

export function TopBar() {
  const { user, logout } = useAuth()
  const { count, openCart } = useCart()
  const location = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const goToRestaurants = () => {
    setMenuOpen(false)
    const scroll = () =>
      document.getElementById('restaurants')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    if (location.pathname === '/') scroll()
    else {
      navigate('/')
      window.setTimeout(scroll, 120)
    }
  }

  const signOut = () => {
    logout()
    setMenuOpen(false)
    navigate(roleHome.customer)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center gap-6">
        <Logo />

        <nav className="hidden items-center gap-6 lg:flex">
          <NavLink to="/" end className={navLinkClass}>
            الرئيسية
          </NavLink>
          <button type="button" onClick={goToRestaurants} className="px-1 py-2 text-sm text-muted transition-colors hover:text-ink">
            المطاعم
          </button>
          <NavLink to="/orders" className={navLinkClass}>
            طلباتي
          </NavLink>
          <NavLink to="/track" className={navLinkClass}>
            تتبع طلب
          </NavLink>
        </nav>

        <div className="ms-auto flex items-center gap-2">
          <span className="hidden items-center gap-1.5 text-xs text-muted xl:flex">
            <MapPin className="h-4 w-4 text-primary-container" />
            التوصيل إلى <span className="font-semibold text-ink">المعادي، القاهرة</span>
          </span>
          <span className="mx-2 hidden h-5 w-px bg-line xl:block" />

          <button
            type="button"
            onClick={openCart}
            aria-label={count > 0 ? `السلة، ${count} أصناف` : 'السلة'}
            className="relative grid h-10 w-10 place-items-center rounded-xl text-ink transition-colors hover:bg-surface-low"
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute end-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-primary-container px-1 text-[10px] font-semibold text-white">
                {count}
              </span>
            )}
          </button>

          {user && user.role !== 'customer' && (
            <Link to={roleHome[user.role]} className="btn btn-dark btn-sm hidden md:inline-flex">
              <LayoutDashboard className="h-3.5 w-3.5" /> لوحة التحكم
            </Link>
          )}

          {user ? (
            <div className="flex items-center gap-2.5 ps-1">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-soft text-sm font-semibold text-primary">
                {initial(user.name)}
              </span>
              <div className="hidden leading-tight sm:block">
                <div className="text-xs font-semibold">{user.name}</div>
                <div className="text-[11px] text-muted">{roleLabel[user.role]}</div>
              </div>
              <button
                type="button"
                onClick={signOut}
                aria-label="تسجيل الخروج"
                title="تسجيل الخروج"
                className="hidden h-9 w-9 place-items-center rounded-lg text-muted transition-colors hover:bg-danger-soft hover:text-danger sm:grid"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm hidden px-4 py-2 sm:inline-flex">
              تسجيل الدخول
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label="القائمة"
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center rounded-xl text-ink transition-colors hover:bg-surface-low lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-line bg-surface-white lg:hidden">
          <div className="container-page flex flex-col gap-0.5 py-3">
            <span className="mb-2 flex items-center gap-1.5 px-3 text-xs text-muted">
              <MapPin className="h-3.5 w-3.5 text-primary-container" /> التوصيل إلى المعادي، القاهرة
            </span>
            <NavLink to="/" end onClick={() => setMenuOpen(false)} className={mobileLinkClass}>
              الرئيسية
            </NavLink>
            <button type="button" onClick={goToRestaurants} className="rounded-lg px-3 py-2.5 text-start text-sm text-muted">
              المطاعم
            </button>
            <NavLink to="/orders" onClick={() => setMenuOpen(false)} className={mobileLinkClass}>
              طلباتي
            </NavLink>
            <NavLink to="/track" onClick={() => setMenuOpen(false)} className={mobileLinkClass}>
              تتبع طلب
            </NavLink>
            {user && user.role !== 'customer' && (
              <NavLink to={roleHome[user.role]} onClick={() => setMenuOpen(false)} className={mobileLinkClass}>
                لوحة التحكم
              </NavLink>
            )}
            <div className="mt-3 border-t border-line pt-3">
              {user ? (
                <button type="button" onClick={signOut} className="btn btn-ghost w-full">
                  <LogOut className="h-4 w-4" /> تسجيل الخروج
                </button>
              ) : (
                <Link to="/login" onClick={() => setMenuOpen(false)} className="btn btn-primary w-full">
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
