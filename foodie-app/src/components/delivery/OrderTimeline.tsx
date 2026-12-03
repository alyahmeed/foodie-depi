import { Bike, CheckCircle2, ChefHat, Clock3, PackageCheck } from 'lucide-react'
import { timeLabel } from '../../lib/format'
import type { OrderStatus } from '../../types'

const deliverySteps: {
  status: OrderStatus
  label: string
  caption: string
  Icon: typeof Clock3
}[] = [
  { status: 'new', label: 'تم استلام طلبك', caption: 'في انتظار تأكيد المطعم', Icon: Clock3 },
  { status: 'preparing', label: 'قيد التحضير', caption: 'المطعم بيجهّز طلبك دلوقتي', Icon: ChefHat },
  { status: 'readyForPickup', label: 'جاهز للاستلام', caption: 'بانتظار وصول المندوب للمطعم', Icon: PackageCheck },
  { status: 'onway', label: 'في الطريق إليك', caption: 'المندوب استلم الطلب وجاي لك', Icon: Bike },
  { status: 'delivered', label: 'تم التوصيل', caption: 'بالهنا والشفا!', Icon: CheckCircle2 },
]

const stepIndex = (status: OrderStatus) => deliverySteps.findIndex((step) => step.status === status)

interface Times {
  createdAt?: string
  readyAt?: string
  pickedUpAt?: string
  deliveredAt?: string
}

/** تايم لاين رأسي لمراحل الطلب مع أوقات كل مرحلة لو متاحة. */
export function OrderTimeline({ status, times }: { status: OrderStatus; times: Times }) {
  const current = stepIndex(status)
  const timeFor: Partial<Record<OrderStatus, string | undefined>> = {
    new: times.createdAt,
    readyForPickup: times.readyAt,
    onway: times.pickedUpAt,
    delivered: times.deliveredAt,
  }

  return (
    <ol className="relative space-y-5">
      {deliverySteps.map((step, index) => {
        const done = index < current || status === 'delivered'
        const active = index === current && status !== 'delivered'
        return (
          <li key={step.status} className="relative flex gap-3">
            {index < deliverySteps.length - 1 && (
              <span
                className={`absolute start-[17px] top-9 h-[calc(100%-12px)] w-0.5 ${
                  index < current ? 'bg-positive' : 'bg-line'
                }`}
              />
            )}
            <span
              className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-full transition ${
                done
                  ? 'bg-positive text-white'
                  : active
                    ? 'bg-primary-container text-white ring-4 ring-primary-soft'
                    : 'bg-surface-low text-muted'
              }`}
            >
              <step.Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex items-center justify-between gap-2">
                <span className={`text-sm font-black ${done || active ? 'text-ink' : 'text-muted'}`}>{step.label}</span>
                {timeFor[step.status] && (done || active) && (
                  <span className="text-[10px] font-bold text-muted">{timeLabel(timeFor[step.status])}</span>
                )}
              </div>
              {active && <p className="mt-0.5 text-[11px] font-bold text-muted">{step.caption}</p>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

/** شريط مراحل أفقي مختصر (لقائمة الطلبات). */
export function OrderStepper({ status }: { status: OrderStatus }) {
  const current = stepIndex(status)
  return (
    <div className="flex items-center gap-1.5">
      {deliverySteps.map((step, index) => {
        const done = index <= current
        return (
          <div key={step.status} className="flex flex-1 flex-col items-center gap-1.5">
            <div className={`h-1.5 w-full rounded-full ${done ? 'bg-positive' : 'bg-line'}`} />
            <span className={`hidden text-[10px] font-extrabold sm:block ${done ? 'text-positive' : 'text-muted'}`}>
              {step.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}
