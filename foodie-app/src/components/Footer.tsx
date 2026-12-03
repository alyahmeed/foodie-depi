import { Link } from 'react-router-dom'
import { LogoMark, Wordmark } from './Logo'

const columns = [
  {
    title: 'للعملاء',
    links: [
      { to: '/', label: 'المطاعم' },
      { to: '/orders', label: 'طلباتي' },
      { to: '/track', label: 'تتبع طلب' },
    ],
  },
  {
    title: 'للشركاء',
    links: [
      { to: '/join', label: 'انضم كمطعم' },
      { to: '/login', label: 'دخول المطاعم والمناديب' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-surface-white">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <LogoMark className="h-8 w-8" />
            <Wordmark className="text-xl" />
          </div>
          <p className="mt-3 max-w-xs text-sm leading-7 text-muted">
            منصة لطلب الأكل من مطاعم وسلاسل القاهرة، مع تتبع لحظي لكل طلب.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="font-sans text-sm font-semibold text-ink">{column.title}</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="transition-colors hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-wrap justify-between gap-2 py-5 text-xs text-muted">
          <span>© 2026 Foodie. مشروع تخرج DEPI — مسار React.</span>
          <span>القاهرة، مصر</span>
        </div>
      </div>
    </footer>
  )
}
