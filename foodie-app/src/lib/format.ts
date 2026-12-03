const baseUrl = (import.meta.env as { BASE_URL?: string } | undefined)?.BASE_URL ?? '/'

export const asset = (name: string) => `${baseUrl}images/${name}`

export const money = (value: number) => `${value} ج.م`

export const initial = (name: string) => name.trim().charAt(0) || '؟'
