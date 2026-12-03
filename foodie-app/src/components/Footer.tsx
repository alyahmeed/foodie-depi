import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface-low">
      <div className="container-page flex flex-col items-center justify-between gap-5 py-9 text-sm text-muted md:flex-row">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-lg font-black text-primary-container">Foodie</span>
          <span>- منصة طلب الطعام الأولى</span>
          <span className="hidden md:inline">© 2026 جميع الحقوق محفوظة.</span>
        </div>
        <div className="flex items-center gap-5 font-bold">
          <Link to="/" className="transition hover:text-primary">
            الرئيسية
          </Link>
          <Link to="/orders" className="transition hover:text-primary">
            طلباتي
          </Link>
          <Link to="/join" className="transition hover:text-primary">
            انضم كمطعم
          </Link>
          <Link to="/login" className="transition hover:text-primary">
            تسجيل الدخول
          </Link>
        </div>
      </div>
    </footer>
  )
}
