import { Clock3, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { money } from '../lib/format'
import type { Restaurant } from '../types'

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const free = restaurant.deliveryFee === 0
  return (
    <Link to={`/restaurant/${restaurant.id}`} className="group block rounded-card focus-visible:ring-offset-4">
      <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-surface-container">
        <img
          src={restaurant.image}
          alt=""
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
        {restaurant.badge && (
          <span className="absolute start-3 top-3 rounded-md bg-surface-white px-2 py-0.5 text-[11px] font-semibold text-ink">
            {restaurant.badge}
          </span>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-display text-[17px] font-semibold text-ink group-hover:text-primary">
            {restaurant.name}
          </h3>
          <p className="mt-0.5 truncate text-sm text-muted">{restaurant.cuisine}</p>
        </div>
        <span className="flex shrink-0 items-center gap-1 rounded-md bg-surface-low px-1.5 py-0.5 text-sm font-semibold">
          <Star className="h-3.5 w-3.5 fill-saffron text-saffron" />
          {restaurant.rating}
        </span>
      </div>
      <div className="mt-2 flex items-center gap-3 text-[13px] text-muted">
        <span className="flex items-center gap-1">
          <Clock3 className="h-3.5 w-3.5" /> {restaurant.deliveryTime} د
        </span>
        <span className="h-1 w-1 rounded-full bg-line" />
        <span className={free ? 'font-semibold text-positive' : ''}>
          {free ? 'توصيل مجاني' : `توصيل ${money(restaurant.deliveryFee)}`}
        </span>
      </div>
    </Link>
  )
}
