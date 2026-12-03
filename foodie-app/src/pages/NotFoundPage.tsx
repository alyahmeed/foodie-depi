import { useEffect } from 'react'
import { Compass } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { EmptyState } from '../components/EmptyState'

export function NotFoundPage() {
  const location = useLocation()

  return (
    <div className="container-page py-16">
      <EmptyState
        icon={<Compass className="h-7 w-7" />}
        title="الصفحة غير موجودة"
        text={`الرابط «${location.pathname}» غير متاح. جرّب العودة للرئيسية.`}
        action={
          <Link to="/" className="btn btn-primary btn-sm">
            العودة للرئيسية
          </Link>
        }
      />
    </div>
  )
}

export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}
