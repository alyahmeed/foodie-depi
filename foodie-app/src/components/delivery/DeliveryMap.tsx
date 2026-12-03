import { useLayoutEffect, useRef, useState } from 'react'
import type { OrderStatus } from '../../types'

// مسار الرحلة من المطعم (بداية) إلى العميل (نهاية) على خريطة مبسّطة.
const ROUTE = 'M 64 206 C 150 40, 300 250, 420 74'
const START = { x: 64, y: 206 }
const END = { x: 420, y: 74 }

/**
 * خريطة SVG خفيفة بدون أي مكتبات أو اتصال خارجي.
 * موقع المندوب يُحسب من نسبة التقدم (0-100) اللي بيبعتها تطبيق المندوب.
 */
export function DeliveryMap({
  status,
  progress,
  className = '',
}: {
  status: OrderStatus
  progress: number
  className?: string
}) {
  const pathRef = useRef<SVGPathElement>(null)
  const [point, setPoint] = useState(START)

  const moving = status === 'onway' || status === 'delivered'
  const value = status === 'delivered' ? 100 : moving ? Math.min(100, Math.max(0, progress)) : 0

  useLayoutEffect(() => {
    const path = pathRef.current
    if (!path) return
    const length = path.getTotalLength()
    const at = path.getPointAtLength((length * value) / 100)
    setPoint({ x: at.x, y: at.y })
  }, [value])

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-[#F3EEE8] ${className}`}>
      <svg viewBox="0 0 480 270" className="block h-full w-full" role="img" aria-label="خريطة تتبع المندوب">
        {/* بلوكات المباني */}
        {Array.from({ length: 6 }).map((_, col) =>
          Array.from({ length: 4 }).map((__, row) => (
            <rect
              key={`${col}-${row}`}
              x={14 + col * 78}
              y={14 + row * 64}
              width={62}
              height={48}
              rx={8}
              fill={(col + row) % 5 === 0 ? '#DCEFD9' : '#FBF8F4'}
            />
          )),
        )}
        {/* نهر صغير للزينة */}
        <path d="M 0 250 C 120 230, 220 270, 480 236 L 480 270 L 0 270 Z" fill="#D6E8F5" />

        {/* المسار الكامل */}
        <path d={ROUTE} fill="none" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" />
        <path
          ref={pathRef}
          d={ROUTE}
          fill="none"
          stroke="#E7DED5"
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray="2 10"
        />
        {/* الجزء المقطوع */}
        <path
          d={ROUTE}
          fill="none"
          stroke="#F97316"
          strokeWidth={6}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="100 100"
          strokeDashoffset={100 - value}
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />

        {/* المطعم */}
        <g transform={`translate(${START.x} ${START.y})`}>
          {!moving && (
            <circle
              r={24}
              fill="#F97316"
              opacity={0.18}
              className="animate-ping"
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
          )}
          <circle r={17} fill="#FFFFFF" stroke="#F97316" strokeWidth={3} />
          <text textAnchor="middle" dominantBaseline="central" fontSize={16}>
            🏪
          </text>
        </g>

        {/* العميل */}
        <g transform={`translate(${END.x} ${END.y})`}>
          <circle r={17} fill="#FFFFFF" stroke="#16A34A" strokeWidth={3} />
          <text textAnchor="middle" dominantBaseline="central" fontSize={16}>
            🏠
          </text>
        </g>

        {/* المندوب */}
        {moving && (
          <g style={{ transform: `translate(${point.x}px, ${point.y}px)`, transition: 'transform 1s ease' }}>
            {status === 'onway' && <circle r={26} fill="#4F46E5" opacity={0.15} className="animate-pulse" />}
            <circle r={18} fill="#4F46E5" stroke="#FFFFFF" strokeWidth={3} />
            <text textAnchor="middle" dominantBaseline="central" fontSize={17}>
              🛵
            </text>
          </g>
        )}
      </svg>
    </div>
  )
}
