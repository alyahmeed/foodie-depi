import { Bike, Clock3, Star, Store } from 'lucide-react'
import { Link } from 'react-router-dom'
import { money } from '../lib/format'
import type { Restaurant } from '../types'

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <Link
      to={`/restaurant/${restaurant.id}`}
      className="card group flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-primary-container/40 hover:shadow-cardHover"
    >
      <div className="relative h-44 overflow-hidden bg-surface-container">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {restaurant.badge && (
          <span className="absolute start-3 top-3 rounded-lg bg-surface-white/95 px-2.5 py-1 text-[11px] font-black text-ink shadow">
            {restaurant.badge}
          </span>
        )}
        <span className="absolute bottom-3 end-3 flex items-center gap-1 rounded-lg bg-ink/80 px-2 py-1 text-[11px] font-extrabold text-white">
          <Clock3 className="h-3 w-3" /> {restaurant.deliveryTime} دقيقة
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-start justify-between gap-2">
          <h3 className="text-base font-black">{restaurant.name}</h3>
          <span className="flex items-center gap-1 text-xs font-extrabold text-warning">
            <Star className="h-3.5 w-3.5 fill-current" /> {restaurant.rating}
          </span>
        </div>
        <p className="mb-3 line-clamp-1 text-xs font-semibold text-muted">{restaurant.cuisine}</p>
        <div className="mt-auto flex items-center gap-3 text-[11px] font-extrabold text-muted">
          <span className="flex items-center gap-1">
            <Store className="h-3.5 w-3.5" /> {restaurant.branches} فروع
          </span>
          <span className="flex items-center gap-1">
            <Bike className="h-3.5 w-3.5" />
            {restaurant.deliveryFee === 0 ? (
              <span className="text-positive">توصيل مجاني</span>
            ) : (
              money(restaurant.deliveryFee)
            )}
          </span>
          <span className="ms-auto text-primary-container">عرض المنيو</span>
        </div>
      </div>
    </Link>
  )
}
