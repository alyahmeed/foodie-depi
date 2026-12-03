import { Star } from 'lucide-react'

export function StarRating({
  value,
  onChange,
  size = 'md',
}: {
  value: number
  onChange?: (value: number) => void
  size?: 'sm' | 'md' | 'lg'
}) {
  const box = size === 'lg' ? 'h-8 w-8' : size === 'sm' ? 'h-3.5 w-3.5' : 'h-5 w-5'
  return (
    <div className="flex items-center gap-0.5" dir="ltr" aria-label={`${value} من 5`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const icon = (
          <Star className={`${box} ${star <= value ? 'fill-amber-400 text-amber-400' : 'text-line'}`} />
        )
        return onChange ? (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            aria-label={`${star} نجوم`}
            className="rounded p-0.5 transition hover:scale-110"
          >
            {icon}
          </button>
        ) : (
          <span key={star}>{icon}</span>
        )
      })}
    </div>
  )
}
