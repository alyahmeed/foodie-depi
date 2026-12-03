import type { ReactNode } from 'react'

export function EmptyState({
  icon,
  title,
  text,
  action,
}: {
  icon: ReactNode
  title: string
  text?: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-line bg-surface-white px-6 py-14 text-center">
      <div className="mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-primary-soft text-primary-container">
        {icon}
      </div>
      <h3 className="text-lg font-black">{title}</h3>
      {text && <p className="mt-1.5 max-w-sm text-sm font-semibold text-muted">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
