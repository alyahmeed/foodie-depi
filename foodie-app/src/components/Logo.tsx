import { Link } from 'react-router-dom'

/** علامة Foodie: دبوس موقع بداخله طبق — «الأكل بيوصلك». */
export function LogoMark({ className = 'h-9 w-9', tone = 'brand' }: { className?: string; tone?: 'brand' | 'light' }) {
  const bg = tone === 'brand' ? '#A3184A' : '#FFFFFF'
  const fg = tone === 'brand' ? '#FFFFFF' : '#A3184A'
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill={bg} />
      <path
        fill={fg}
        fillRule="evenodd"
        d="M32 10c-9.4 0-17 7.4-17 16.6C15 39 32 54 32 54s17-15 17-27.4C49 17.4 41.4 10 32 10Zm0 7.5a9.2 9.2 0 1 1 0 18.4 9.2 9.2 0 0 1 0-18.4Z"
      />
      <circle cx="32" cy="26.7" r="4.2" fill="#E8A317" />
    </svg>
  )
}

export function Wordmark({ className = 'text-[22px]', light = false }: { className?: string; light?: boolean }) {
  return (
    <span
      dir="ltr"
      className={`font-display font-bold leading-none tracking-[-0.03em] ${light ? 'text-white' : 'text-ink'} ${className}`}
    >
      foodie
    </span>
  )
}

export function Logo({ to = '/', light = false }: { to?: string; light?: boolean }) {
  return (
    <Link to={to} aria-label="Foodie — الرئيسية" className="flex shrink-0 items-center gap-2">
      <LogoMark tone={light ? 'light' : 'brand'} />
      <Wordmark light={light} />
    </Link>
  )
}
