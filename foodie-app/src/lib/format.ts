const baseUrl = (import.meta.env as { BASE_URL?: string } | undefined)?.BASE_URL ?? '/'

export const asset = (name: string) => `${baseUrl}images/${name}`

export const money = (value: number) => `${value} ج.م`

/** يعرض الوقت بالعربي لو القيمة ISO، وإلا يرجّع النص كما هو (زي "منذ 5 دقائق"). */
export const timeLabel = (value?: string) => {
  if (!value) return ''
  const date = new Date(value)
  if (!/^\d{4}-\d{2}-\d{2}T/.test(value) || Number.isNaN(date.getTime())) return value
  return date.toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' })
}

export const isToday = (value?: string) => {
  if (!value || !/^\d{4}-\d{2}-\d{2}T/.test(value)) return false
  return new Date(value).toDateString() === new Date().toDateString()
}

export const initial = (name: string) => name.trim().charAt(0) || '؟'
