import { Bike, CheckCircle2, ChefHat, Clock3, PackageCheck, XCircle } from 'lucide-react'
import type { OrderStatus } from '../types'

export const statusMeta: Record<
  OrderStatus,
  { label: string; className: string; Icon: typeof Clock3 }
> = {
  new: { label: 'جديد', className: 'bg-primary-soft text-primary', Icon: Clock3 },
  preparing: { label: 'قيد التحضير', className: 'bg-warning-soft text-warning', Icon: ChefHat },
  readyForPickup: { label: 'جاهز للاستلام', className: 'bg-indigo-soft text-indigo', Icon: PackageCheck },
  onway: { label: 'في الطريق', className: 'bg-indigo-soft text-indigo', Icon: Bike },
  delivered: { label: 'تم التوصيل', className: 'bg-positive-soft text-positive', Icon: CheckCircle2 },
  rejected: { label: 'مرفوض', className: 'bg-danger-soft text-danger', Icon: XCircle },
}

export function StatusBadge({ status }: { status: OrderStatus }) {
  const { label, className, Icon } = statusMeta[status]
  return (
    <span className={`pill ${className}`}>
      <Icon className="h-3.5 w-3.5" />
      {label}
    </span>
  )
}
