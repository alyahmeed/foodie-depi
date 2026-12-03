import type {
  JoinRequest,
  MenuItem,
  Order,
  OrderStatus,
  CourierStats,
  PlatformRestaurant,
  Role,
  TrackInfo,
} from '../types'

const TOKEN_KEY = 'foodie.token.v1'
const API_BASE = (import.meta.env.VITE_API_BASE || '/api').replace(/\/$/, '')

export interface ApiUser {
  id: string
  name: string
  email: string
  role: Role
  phone?: string
  restaurantId?: string
  status?: string
}

export interface ApiPlatformUser extends ApiUser {
  orders?: number
}

export interface AuthResponse {
  token: string
  user: ApiUser
}

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

export const tokenStore = {
  get: (): string | null => {
    try {
      return localStorage.getItem(TOKEN_KEY)
    } catch {
      return null
    }
  },
  set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = tokenStore.get()
  const headers = new Headers(options.headers)
  headers.set('Content-Type', 'application/json')
  if (token) headers.set('Authorization', `Bearer ${token}`)

  let response: Response
  try {
    response = await fetch(`${API_BASE}${path}`, { ...options, headers })
  } catch {
    throw new ApiError('تعذّر الاتصال بالسيرفر. تأكد أن Foodie API شغّال.', 0)
  }

  if (!response.ok) {
    let message = 'حدث خطأ غير متوقع.'
    try {
      const body = (await response.json()) as { error?: string }
      if (body.error) message = body.error
    } catch {
      /* keep default message */
    }
    throw new ApiError(message, response.status)
  }

  if (response.status === 204) return undefined as T
  return (await response.json()) as T
}

export const api = {
  login: (email: string, password: string) =>
    request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (input: { name: string; email: string; phone: string; password: string }) =>
    request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(input),
    }),

  me: () => request<{ user: ApiUser }>('/auth/me'),

  health: () => request<{ ok: boolean; store: 'mongodb' | 'memory' }>('/health'),

  getRestaurants: (includeSuspended = false) =>
    request<PlatformRestaurant[]>(`/restaurants${includeSuspended ? '?all=true' : ''}`),

  getRestaurant: (id: string) => request<PlatformRestaurant>(`/restaurants/${id}`),

  toggleRestaurantStatus: (id: string) =>
    request<PlatformRestaurant>(`/restaurants/${id}/status`, { method: 'PATCH' }),

  getMenu: (restaurantId?: string) =>
    request<MenuItem[]>(`/menu${restaurantId ? `?restaurantId=${encodeURIComponent(restaurantId)}` : ''}`),

  createMenuItem: (input: Omit<MenuItem, 'id'>) =>
    request<MenuItem>('/menu', { method: 'POST', body: JSON.stringify(input) }),

  updateMenuItem: (id: string, patch: Partial<MenuItem>) =>
    request<MenuItem>(`/menu/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }),

  createOrder: (input: {
    restaurantId: string
    customerName: string
    phone: string
    address: string
    note?: string
    items: Order['items']
    total: number
  }) => request<Order>('/orders', { method: 'POST', body: JSON.stringify(input) }),

  getOrders: () => request<Order[]>('/orders'),

  getAvailableOrders: () => request<Order[]>('/orders/available'),

  getMyDeliveries: () => request<Order[]>('/orders/mine'),

  claimOrder: (id: string) => request<Order>(`/orders/${id}/claim`, { method: 'POST' }),

  deliverOrder: (id: string, code: string) =>
    request<Order>(`/orders/${id}/deliver`, { method: 'POST', body: JSON.stringify({ code }) }),

  updateCourierLocation: (id: string, input: { progress?: number; lat?: number; lng?: number }) =>
    request<Order>(`/orders/${id}/location`, { method: 'POST', body: JSON.stringify(input) }),

  trackOrder: (id: string) => request<TrackInfo>(`/orders/${encodeURIComponent(id)}/track`),

  rateOrder: (id: string, stars: number, comment?: string) =>
    request<Order>(`/orders/${id}/rate`, { method: 'POST', body: JSON.stringify({ stars, comment }) }),

  getCouriers: () => request<CourierStats[]>('/couriers'),

  releaseOrder: (id: string) => request<Order>(`/orders/${id}/release`, { method: 'POST' }),

  updateOrderStatus: (id: string, status: OrderStatus) =>
    request<Order>(`/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),

  getUsers: () => request<ApiPlatformUser[]>('/users'),

  getJoinRequests: () => request<JoinRequest[]>('/join-requests'),

  createJoinRequest: (input: { name: string; owner: string; type: string; emoji?: string; phone?: string }) =>
    request<JoinRequest>('/join-requests', { method: 'POST', body: JSON.stringify(input) }),

  approveJoinRequest: (id: string) =>
    request<{ request: JoinRequest; restaurant: PlatformRestaurant }>(`/join-requests/${id}/approve`, {
      method: 'POST',
    }),

  rejectJoinRequest: (id: string) =>
    request<JoinRequest>(`/join-requests/${id}/reject`, { method: 'POST' }),
}
