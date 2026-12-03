import { useLayoutEffect, useRef, useState } from 'react'
import { Bike, House, Store } from 'lucide-react'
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
    <div className={`relative overflow-hidden rounded-2xl bg-[#F1EFEC] ${className}`}>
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
              fill={(col + row) % 5 === 0 ? '#E2EEE5' : '#FAF9F7'}
            />
          )),
        )}
        {/* نهر صغير للزينة */}
        <path d="M 0 250 C 120 230, 220 270, 480 236 L 480 270 L 0 270 Z" fill="#DCE7F2" />

        {/* المسار الكامل */}
        <path d={ROUTE} fill="none" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" />
        <path
          ref={pathRef}
          d={ROUTE}
          fill="none"
          stroke="#DDD7D3"
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray="2 10"
        />
        {/* الجزء المقطوع */}
        <path
          d={ROUTE}
          fill="none"
          stroke="#A3184A"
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
              fill="#A3184A"
              opacity={0.18}
              className="animate-ping"
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
          )}
          <circle r={17} fill="#FFFFFF" stroke="#A3184A" strokeWidth={3} />
          <Store x={-9} y={-9} width={18} height={18} color="#A3184A" strokeWidth={2.2} />
        </g>

        {/* العميل */}
        <g transform={`translate(${END.x} ${END.y})`}>
          <circle r={17} fill="#FFFFFF" stroke="#12805C" strokeWidth={3} />
          <House x={-9} y={-9} width={18} height={18} color="#12805C" strokeWidth={2.2} />
        </g>

        {/* المندوب */}
        {moving && (
          <g style={{ transform: `translate(${point.x}px, ${point.y}px)`, transition: 'transform 1s ease' }}>
            {status === 'onway' && <circle r={26} fill="#2F55C9" opacity={0.15} className="animate-pulse" />}
            <circle r={18} fill="#2F55C9" stroke="#FFFFFF" strokeWidth={3} />
            <Bike x={-10} y={-10} width={20} height={20} color="#FFFFFF" strokeWidth={2.2} />
          </g>
        )}
      </svg>
    </div>
  )
}
