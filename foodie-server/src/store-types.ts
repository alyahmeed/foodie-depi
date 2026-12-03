import type { JoinRequest, MenuItem, Order, OrderStatus, PublicUser, Restaurant, User } from './types.js'

export interface CreateUserInput {
  name: string
  email: string
  password: string
  phone?: string
}

export interface PlaceOrderInput extends Omit<Order, 'id' | 'createdAt'> {}

export interface Store {
  findUserByEmail(email: string): Promise<User | undefined>
  findUserById(id: string): Promise<User | undefined>
  createUser(input: CreateUserInput): Promise<User>
  getRestaurants(activeOnly?: boolean): Promise<Restaurant[]>
  getRestaurant(id: string): Promise<Restaurant | undefined>
  getMenu(restaurantId?: string): Promise<MenuItem[]>
  getMenuItem(id: string): Promise<MenuItem | undefined>
  createMenuItem(input: Omit<MenuItem, 'id'>): Promise<MenuItem>
  updateMenuItem(id: string, patch: Partial<MenuItem>): Promise<MenuItem | undefined>
  createOrder(input: PlaceOrderInput): Promise<Order>
  getOrder(id: string): Promise<Order | undefined>
  getOrders(params: {
    restaurantId?: string
    customerEmail?: string
    courierId?: string
    status?: OrderStatus
    availableOnly?: boolean
  }): Promise<Order[]>
  updateOrderStatus(id: string, status: OrderStatus): Promise<Order | undefined>
  claimOrder(id: string, courier: { id: string; name: string; phone?: string }): Promise<Order | undefined>
  patchOrder(id: string, patch: Partial<Order>): Promise<Order | undefined>
  markOrderDelivered(id: string, courierId: string): Promise<Order | undefined>
  releaseOrder(id: string, courierId: string): Promise<Order | undefined>
  getUsers(): Promise<PublicUser[]>
  getJoinRequests(pendingOnly?: boolean): Promise<JoinRequest[]>
  createJoinRequest(input: Omit<JoinRequest, 'id' | 'status' | 'date'>): Promise<JoinRequest>
  approveJoinRequest(id: string): Promise<{ request?: JoinRequest; restaurant?: Restaurant }>
  rejectJoinRequest(id: string): Promise<JoinRequest | undefined>
  toggleRestaurantStatus(id: string): Promise<Restaurant | undefined>
}

export type StoreKind = 'mongodb' | 'memory'
