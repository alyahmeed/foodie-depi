import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import { randomUUID } from 'node:crypto'
import type { CreateUserInput, PlaceOrderInput, Store } from './store-types.js'
import type { JoinRequest, MenuItem, Order, OrderStatus, PublicUser, Restaurant, User } from './types.js'
import { byNewest, publicUser, seedData } from './seed-data.js'
import { JoinRequestModel, MenuItemModel, OrderModel, RestaurantModel, UserModel } from './models.js'

type Doc = Record<string, unknown> & { _id: string; __v?: number }

function toEntity<T>(doc: Doc | null): T | undefined {
  if (!doc) return undefined
  const { _id, __v, ...rest } = doc
  void __v
  return { id: String(_id), ...rest } as T
}

class MongoStore implements Store {
  async seedIfEmpty(): Promise<void> {
    const users = await UserModel.estimatedDocumentCount()
    if (users > 0) {
      // قاعدة بيانات قديمة: تأكد من وجود حسابات المناديب بدون حذف أي بيانات.
      for (const courier of seedData().users.filter((user) => user.role === 'courier')) {
        if (await UserModel.exists({ email: courier.email })) continue
        const { id, ...rest } = courier
        await UserModel.create({ _id: id, ...rest })
        console.log(`🚴 تمت إضافة حساب المندوب: ${courier.email}`)
      }
      return
    }
    const data = seedData()
    const strip = (items: { id: string }[]) => items.map(({ id, ...rest }) => ({ _id: id, ...rest }))
    await Promise.all([
      UserModel.insertMany(strip(data.users)),
      RestaurantModel.insertMany(strip(data.restaurants)),
      MenuItemModel.insertMany(strip(data.menuItems)),
      OrderModel.insertMany(strip(data.orders)),
      JoinRequestModel.insertMany(strip(data.joinRequests)),
    ])
    console.log('🌱 تمت تهيئة قاعدة البيانات ببيانات Foodie التجريبية')
  }

  async findUserByEmail(email: string): Promise<User | undefined> {
    return toEntity<User>(await UserModel.findOne({ email: email.toLowerCase() }).lean<Doc>())
  }

  async findUserById(id: string): Promise<User | undefined> {
    return toEntity<User>(await UserModel.findById(id).lean<Doc>())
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
    const { id, ...rest } = user
    await UserModel.create({ _id: id, ...rest })
    return user
  }

  async getRestaurants(activeOnly = false): Promise<Restaurant[]> {
    const query: Record<string, unknown> = activeOnly ? { status: 'active' } : {}
    const docs = await RestaurantModel.find(query).lean<Doc[]>()
    return docs.map((doc) => toEntity<Restaurant>(doc)!).filter(Boolean)
  }

  async getRestaurant(id: string): Promise<Restaurant | undefined> {
    return toEntity<Restaurant>(await RestaurantModel.findById(id).lean<Doc>())
  }

  async getMenu(restaurantId?: string): Promise<MenuItem[]> {
    const query = restaurantId ? { restaurantId } : {}
    const docs = await MenuItemModel.find(query).lean<Doc[]>()
    return docs.map((doc) => toEntity<MenuItem>(doc)!).filter(Boolean)
  }

  async getMenuItem(id: string): Promise<MenuItem | undefined> {
    return toEntity<MenuItem>(await MenuItemModel.findById(id).lean<Doc>())
  }

  async createMenuItem(input: Omit<MenuItem, 'id'>): Promise<MenuItem> {
    const item: MenuItem = { ...input, id: `m-${randomUUID().slice(0, 8)}` }
    const { id, ...rest } = item
    await MenuItemModel.create({ _id: id, ...rest })
    return item
  }

  async updateMenuItem(id: string, patch: Partial<MenuItem>): Promise<MenuItem | undefined> {
    return toEntity<MenuItem>(
      await MenuItemModel.findByIdAndUpdate(id, { $set: patch }, { returnDocument: 'after' }).lean<Doc>(),
    )
  }

  async createOrder(input: PlaceOrderInput): Promise<Order> {
    const order: Order = { ...input, id: `FD-${Math.floor(2000 + Math.random() * 8000)}`, createdAt: new Date().toISOString() }
    const { id, ...rest } = order
    await OrderModel.create({ _id: id, ...rest })
    return order
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return toEntity<Order>(await OrderModel.findById(id).lean<Doc>())
  }

  async getOrders(params: {
    restaurantId?: string
    customerEmail?: string
    courierId?: string
    status?: OrderStatus
    availableOnly?: boolean
  }): Promise<Order[]> {
    const query: Record<string, unknown> = {}
    if (params.restaurantId) query.restaurantId = params.restaurantId
    if (params.customerEmail) query.customerEmail = params.customerEmail.toLowerCase()
    if (params.courierId) query.courierId = params.courierId
    if (params.status) query.status = params.status
    if (params.availableOnly) {
      query.status = 'readyForPickup'
      query.$or = [{ courierId: { $exists: false } }, { courierId: '' }]
    }
    const docs = await OrderModel.find(query).lean<Doc[]>()
    return docs.map((doc) => toEntity<Order>(doc)!).filter(Boolean).sort(byNewest)
  }

  async updateOrderStatus(id: string, status: OrderStatus): Promise<Order | undefined> {
    const now = new Date().toISOString()
    const update: Record<string, unknown> = { status }
    if (status === 'readyForPickup') update.readyAt = now
    if (status === 'delivered') update.deliveredAt = now
    return toEntity<Order>(
      await OrderModel.findByIdAndUpdate(id, { $set: update }, { returnDocument: 'after' }).lean<Doc>(),
    )
  }

  async claimOrder(id: string, courier: { id: string; name: string; phone?: string }): Promise<Order | undefined> {
    const now = new Date().toISOString()
    return toEntity<Order>(
      await OrderModel.findOneAndUpdate(
        {
          _id: id,
          status: 'readyForPickup',
          $or: [{ courierId: { $exists: false } }, { courierId: '' }],
        },
        {
          $set: {
            status: 'onway',
            courierId: courier.id,
            courierName: courier.name,
            courierPhone: courier.phone ?? '',
            courierProgress: 0,
            acceptedAt: now,
            pickedUpAt: now,
          },
        },
        { returnDocument: 'after' },
      ).lean<Doc>(),
    )
  }

  async patchOrder(id: string, patch: Partial<Order>): Promise<Order | undefined> {
    const { id: _ignored, ...rest } = patch
    void _ignored
    return toEntity<Order>(
      await OrderModel.findByIdAndUpdate(id, { $set: rest }, { returnDocument: 'after' }).lean<Doc>(),
    )
  }

  async markOrderDelivered(id: string, courierId: string): Promise<Order | undefined> {
    return toEntity<Order>(
      await OrderModel.findOneAndUpdate(
        { _id: id, courierId, status: 'onway' },
        { $set: { status: 'delivered', deliveredAt: new Date().toISOString() } },
        { returnDocument: 'after' },
      ).lean<Doc>(),
    )
  }

  async releaseOrder(id: string, courierId: string): Promise<Order | undefined> {
    return toEntity<Order>(
      await OrderModel.findOneAndUpdate(
        { _id: id, courierId, status: 'onway' },
        {
          $set: { status: 'readyForPickup' },
          $unset: {
            courierId: '',
            courierName: '',
            courierPhone: '',
            courierProgress: '',
            courierLocation: '',
            acceptedAt: '',
            pickedUpAt: '',
          },
        },
        { returnDocument: 'after' },
      ).lean<Doc>(),
    )
  }

  async getUsers(): Promise<PublicUser[]> {
    const docs = await UserModel.find().lean<Doc[]>()
    return docs.map((doc) => publicUser(toEntity<User>(doc)!))
  }

  async getJoinRequests(pendingOnly = false): Promise<JoinRequest[]> {
    const query: Record<string, unknown> = pendingOnly ? { status: 'pending' } : {}
    const docs = await JoinRequestModel.find(query).lean<Doc[]>()
    return docs.map((doc) => toEntity<JoinRequest>(doc)!).filter(Boolean)
  }

  async createJoinRequest(input: Omit<JoinRequest, 'id' | 'status' | 'date'>): Promise<JoinRequest> {
    const req: JoinRequest = {
      ...input,
      id: `j-${randomUUID().slice(0, 8)}`,
      status: 'pending',
      date: new Date().toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }),
    }
    const { id, ...rest } = req
    await JoinRequestModel.create({ _id: id, ...rest })
    return req
  }

  async approveJoinRequest(id: string): Promise<{ request?: JoinRequest; restaurant?: Restaurant }> {
    const request = toEntity<JoinRequest>(await JoinRequestModel.findById(id).lean<Doc>())
    if (!request || request.status !== 'pending') return {}
    await JoinRequestModel.findByIdAndUpdate(id, { $set: { status: 'approved' } })

    const restaurant: Restaurant = {
      id: `r-${randomUUID().slice(0, 8)}`,
      name: request.name,
      cuisine: request.type,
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
      owner: request.owner,
    }
    const { id: restaurantId, ...rest } = restaurant
    await RestaurantModel.create({ _id: restaurantId, ...rest })
    return { request: { ...request, status: 'approved' }, restaurant }
  }

  async rejectJoinRequest(id: string): Promise<JoinRequest | undefined> {
    return toEntity<JoinRequest>(
      await JoinRequestModel.findByIdAndUpdate(id, { $set: { status: 'rejected' } }, { returnDocument: 'after' }).lean<Doc>(),
    )
  }

  async toggleRestaurantStatus(id: string): Promise<Restaurant | undefined> {
    const restaurant = await this.getRestaurant(id)
    if (!restaurant) return undefined
    const status = restaurant.status === 'active' ? 'suspended' : 'active'
    return toEntity<Restaurant>(
      await RestaurantModel.findByIdAndUpdate(id, { $set: { status } }, { returnDocument: 'after' }).lean<Doc>(),
    )
  }
}

export { MongoStore }
