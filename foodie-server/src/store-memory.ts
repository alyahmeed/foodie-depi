import bcrypt from 'bcryptjs'
import { randomUUID } from 'node:crypto'
import type { CreateUserInput, PlaceOrderInput, Store } from './store-types.js'
import type { JoinRequest, MenuItem, Order, OrderStatus, PublicUser, Restaurant, User } from './types.js'
import { byNewest, publicUser, seedData } from './seed-data.js'

export class MemoryStore implements Store {
  db = seedData()

  async findUserByEmail(email: string): Promise<User | undefined> {
    return this.db.users.find((u) => u.email.toLowerCase() === email.toLowerCase())
  }

  async findUserById(id: string): Promise<User | undefined> {
    return this.db.users.find((u) => u.id === id)
  }

  async createUser(data: CreateUserInput): Promise<User> {
    const user: User = {
      id: `u-${randomUUID().slice(0, 8)}`,
      name: data.name,
      email: data.email.trim().toLowerCase(),
      passwordHash: bcrypt.hashSync(data.password, 10),
      role: 'customer',
      phone: data.phone,
      status: 'نشط',
      createdAt: new Date().toISOString(),
    }
    this.db.users.push(user)
    return user
  }

  async getRestaurants(activeOnly = false): Promise<Restaurant[]> {
    return activeOnly ? this.db.restaurants.filter((r) => r.status === 'active') : [...this.db.restaurants]
  }

  async getRestaurant(id: string): Promise<Restaurant | undefined> {
    return this.db.restaurants.find((r) => r.id === id)
  }

  async getMenu(restaurantId?: string): Promise<MenuItem[]> {
    return restaurantId ? this.db.menuItems.filter((m) => m.restaurantId === restaurantId) : [...this.db.menuItems]
  }

  async getMenuItem(id: string): Promise<MenuItem | undefined> {
    return this.db.menuItems.find((m) => m.id === id)
  }

  async createMenuItem(input: Omit<MenuItem, 'id'>): Promise<MenuItem> {
    const item: MenuItem = { ...input, id: `m-${randomUUID().slice(0, 8)}` }
    this.db.menuItems.unshift(item)
    return item
  }

  async updateMenuItem(id: string, patch: Partial<MenuItem>): Promise<MenuItem | undefined> {
    const idx = this.db.menuItems.findIndex((m) => m.id === id)
    if (idx < 0) return undefined
    this.db.menuItems[idx] = { ...this.db.menuItems[idx], ...patch }
    return this.db.menuItems[idx]
  }

  async createOrder(input: PlaceOrderInput): Promise<Order> {
    const order: Order = { ...input, id: `FD-${Math.floor(2000 + Math.random() * 8000)}`, createdAt: new Date().toISOString() }
    this.db.orders.unshift(order)
    return order
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.db.orders.find((o) => o.id === id)
  }

  async getOrders(params: {
    restaurantId?: string
    customerEmail?: string
    courierId?: string
    status?: OrderStatus
    availableOnly?: boolean
  }): Promise<Order[]> {
    return this.db.orders.filter((o) => {
      if (params.restaurantId && o.restaurantId !== params.restaurantId) return false
      if (params.customerEmail && o.customerEmail?.toLowerCase() !== params.customerEmail.toLowerCase()) return false
      if (params.courierId && o.courierId !== params.courierId) return false
      if (params.status && o.status !== params.status) return false
      if (params.availableOnly && (o.status !== 'readyForPickup' || o.courierId)) return false
      return true
    }).sort(byNewest)
  }

  async updateOrderStatus(id: string, status: OrderStatus): Promise<Order | undefined> {
    const order = this.db.orders.find((o) => o.id === id)
    if (!order) return undefined
    const now = new Date().toISOString()
    order.status = status
    if (status === 'readyForPickup' && !order.readyAt) order.readyAt = now
    if (status === 'delivered' && !order.deliveredAt) order.deliveredAt = now
    return order
  }

  async claimOrder(id: string, courier: { id: string; name: string; phone?: string }): Promise<Order | undefined> {
    const order = this.db.orders.find(
      (o) => o.id === id && o.status === 'readyForPickup' && !o.courierId,
    )
    if (!order) return undefined
    const now = new Date().toISOString()
    order.status = 'onway'
    order.courierId = courier.id
    order.courierName = courier.name
    order.courierPhone = courier.phone
    order.courierProgress = 0
    order.acceptedAt = now
    order.pickedUpAt = now
    return order
  }

  async patchOrder(id: string, patch: Partial<Order>): Promise<Order | undefined> {
    const order = this.db.orders.find((o) => o.id === id)
    if (!order) return undefined
    Object.assign(order, patch)
    return order
  }

  async markOrderDelivered(id: string, courierId: string): Promise<Order | undefined> {
    const order = this.db.orders.find((o) => o.id === id && o.courierId === courierId && o.status === 'onway')
    if (!order) return undefined
    order.status = 'delivered'
    order.deliveredAt = new Date().toISOString()
    return order
  }

  async releaseOrder(id: string, courierId: string): Promise<Order | undefined> {
    const order = this.db.orders.find((o) => o.id === id && o.courierId === courierId && o.status === 'onway')
    if (!order) return undefined
    delete order.courierId
    delete order.courierName
    delete order.courierPhone
    delete order.courierProgress
    delete order.courierLocation
    delete order.acceptedAt
    delete order.pickedUpAt
    order.status = 'readyForPickup'
    return order
  }

  async getUsers(): Promise<PublicUser[]> {
    return this.db.users.map(publicUser)
  }

  async getJoinRequests(pendingOnly = false): Promise<JoinRequest[]> {
    return pendingOnly ? this.db.joinRequests.filter((j) => j.status === 'pending') : [...this.db.joinRequests]
  }

  async createJoinRequest(input: Omit<JoinRequest, 'id' | 'status' | 'date'>): Promise<JoinRequest> {
    const req: JoinRequest = {
      ...input,
      id: `j-${randomUUID().slice(0, 8)}`,
      status: 'pending',
      date: new Date().toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }),
    }
    this.db.joinRequests.unshift(req)
    return req
  }

  async approveJoinRequest(id: string): Promise<{ request?: JoinRequest; restaurant?: Restaurant }> {
    const req = this.db.joinRequests.find((j) => j.id === id)
    if (!req || req.status !== 'pending') return {}
    req.status = 'approved'
    const restaurant: Restaurant = {
      id: `r-${randomUUID().slice(0, 8)}`,
      name: req.name,
      cuisine: req.type,
      categories: [],
      rating: 0,
      reviews: 0,
      deliveryTime: 35,
      deliveryFee: 10,
      minOrder: 40,
      branches: 1,
      image: '/images/home-2.jpg',
      badge: 'جديد',
      description: 'مطعم انضم حديثًا إلى منصة Foodie.',
      status: 'active',
      owner: req.owner,
    }
    this.db.restaurants.unshift(restaurant)
    return { request: req, restaurant }
  }

  async rejectJoinRequest(id: string): Promise<JoinRequest | undefined> {
    const req = this.db.joinRequests.find((j) => j.id === id)
    if (req && req.status === 'pending') req.status = 'rejected'
    return req
  }

  async toggleRestaurantStatus(id: string): Promise<Restaurant | undefined> {
    const r = this.db.restaurants.find((x) => x.id === id)
    if (r) r.status = r.status === 'active' ? 'suspended' : 'active'
    return r
  }
}
