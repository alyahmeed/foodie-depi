import { UtensilsCrossed } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Logo({ to = '/' }: { to?: string }) {
  return (
    <Link to={to} className="flex shrink-0 items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary-container to-rose-500 text-white shadow-glow">
        <UtensilsCrossed className="h-5 w-5" />
      </span>
      <span className="text-2xl font-black leading-none tracking-tight text-ink">
        Foodie<span className="text-primary-container">.</span>
      </span>
    </Link>
  )
}
