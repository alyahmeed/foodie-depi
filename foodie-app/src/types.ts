export type Role = 'customer' | 'restaurant' | 'admin' | 'courier'

export type OrderStatus = 'new' | 'preparing' | 'readyForPickup' | 'onway' | 'delivered' | 'rejected'

export interface Restaurant {
  id: string
  name: string
  cuisine: string
  categories: string[]
  rating: number
  reviews: number
  deliveryTime: number
  deliveryFee: number
  minOrder: number
  branches: number
  image: string
  badge?: string
  description: string
}

export interface MenuItem {
  id: string
  restaurantId: string
  name: string
  description: string
  price: number
  category: string
  image?: string
  emoji: string
  available: boolean
}

export interface CartItem {
  id: string
  name: string
  price: number
  emoji: string
  image?: string
  restaurantId: string
  restaurantName: string
  qty: number
}

export interface OrderItem {
  name: string
  qty: number
  price: number
}

export interface Order {
  id: string
  restaurantId: string
  restaurantName: string
  customerName: string
  phone: string
  address: string
  note?: string
  items: OrderItem[]
  total: number
  status: OrderStatus
  deliveryFee?: number
  deliveryCode?: string
  courierId?: string
  courierName?: string
  courierPhone?: string
  courierProgress?: number
  courierLocation?: { lat: number; lng: number; updatedAt: string }
  rating?: OrderRating
  readyAt?: string
  acceptedAt?: string
  pickedUpAt?: string
  deliveredAt?: string
  createdAt: string
  mine?: boolean
}

export interface OrderRating {
  stars: number
  comment?: string
  at: string
}

export interface TrackInfo {
  id: string
  status: OrderStatus
  restaurantId: string
  restaurantName: string
  restaurantImage?: string
  items: OrderItem[]
  total: number
  deliveryFee: number
  createdAt: string
  readyAt?: string
  acceptedAt?: string
  pickedUpAt?: string
  deliveredAt?: string
  courierName?: string
  courierPhone?: string
  courierProgress: number
  courierLocation?: { lat: number; lng: number; updatedAt: string }
  rating?: OrderRating
  etaMinutes: number
  address?: string
  customerName?: string
  deliveryCode?: string
  canRate: boolean
}

export interface CourierStats {
  id: string
  name: string
  email: string
  phone?: string
  status: string
  activeOrderId?: string
  activeProgress: number
  delivered: number
  earnings: number
  rating: number | null
  ratingsCount: number
}

export interface PlatformRestaurant extends Restaurant {
  status: 'active' | 'suspended'
  owner: string
}

export interface JoinRequest {
  id: string
  name: string
  owner: string
  type: string
  date: string
  emoji: string
  phone?: string
}

export interface PlatformUser {
  id: string
  name: string
  email: string
  role: string
  status: string
  orders: number
}
