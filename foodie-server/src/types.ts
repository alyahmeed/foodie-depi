export type Role = 'customer' | 'restaurant' | 'admin'

export type OrderStatus = 'new' | 'preparing' | 'onway' | 'delivered' | 'rejected'

export interface User {
  id: string
  name: string
  email: string
  passwordHash: string
  role: Role
  phone?: string
  restaurantId?: string
  status: string
  createdAt: string
}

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
  status: 'active' | 'suspended'
  owner: string
  ownerEmail?: string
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

export interface OrderItem {
  name: string
  qty: number
  price: number
}

export interface Order {
  id: string
  restaurantId: string
  restaurantName: string
  customerId?: string
  customerEmail?: string
  customerName: string
  phone: string
  address: string
  note?: string
  items: OrderItem[]
  total: number
  status: OrderStatus
  createdAt: string
}

export interface JoinRequest {
  id: string
  name: string
  owner: string
  type: string
  date: string
  emoji: string
  phone?: string
  status: 'pending' | 'approved' | 'rejected'
}

export interface PublicUser {
  id: string
  name: string
  email: string
  role: Role
  phone?: string
  restaurantId?: string
  status: string
}
