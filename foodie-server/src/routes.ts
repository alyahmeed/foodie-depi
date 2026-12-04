import bcrypt from 'bcryptjs'
import { randomInt } from 'node:crypto'
import { Router } from 'express'
import type { Response } from 'express'
import { currentUser, optionalAuth, requireAuth, requireRole, signToken } from './auth.js'
import type { AuthedRequest } from './auth.js'
import { publicUser } from './seed-data.js'
import { getStore, getStoreKind } from './store.js'
import { JoinRequestModel, MenuItemModel, OrderModel, UserModel } from './models.js'
import type { JoinRequest, MenuItem, Order, OrderItem, OrderStatus, Restaurant, User } from './types.js'

const router = Router()
const orderStatuses: OrderStatus[] = ['new', 'preparing', 'readyForPickup', 'onway', 'delivered', 'rejected']

// مراحل الطلب اللي يسمح للمطعم/الأدمن بالانتقال لها عبر PATCH.
// الاستلام والتوصيل بتاع المندوب بيتعملوا في endpoints منفصلة.
const statusTransitions: Record<OrderStatus, OrderStatus[]> = {
  new: ['preparing', 'rejected'],
  preparing: ['readyForPickup'],
  readyForPickup: [],
  onway: [],
  delivered: [],
  rejected: [],
}

function fail(res: Response, status: number, message: string) {
  return res.status(status).json({ error: message })
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function param(value: string | string[]): string {
  return Array.isArray(value) ? value[0] ?? '' : value
}

const DEFAULT_DELIVERY_FEE = 15

function isOrderOwner(order: Order, user?: User): boolean {
  return Boolean(
    user?.role === 'customer' &&
      (order.customerId === user.id || order.customerEmail?.toLowerCase() === user.email.toLowerCase()),
  )
}

// كود التسليم سرّي: يظهر للعميل صاحب الطلب (وللأدمن) فقط، ولا يصل للمطعم أو المندوب.
function viewOrder(order: Order, user?: User): Order {
  if (isOrderOwner(order, user) || user?.role === 'admin') return order
  const { deliveryCode, ...rest } = order
  void deliveryCode
  return rest
}

function etaMinutes(order: Order, restaurant?: Restaurant): number {
  const base = restaurant?.deliveryTime ?? 30
  switch (order.status) {
    case 'new':
      return base
    case 'preparing':
      return Math.round(base * 0.8)
    case 'readyForPickup':
      return Math.round(base * 0.5)
    case 'onway':
      return Math.max(1, Math.round(base * 0.4 * (1 - (order.courierProgress ?? 0) / 100)))
    default:
      return 0
  }
}

router.get('/health', (_req, res) => {
  res.json({ ok: true, store: getStoreKind(), time: new Date().toISOString() })
})

router.post('/auth/login', async (req, res) => {
  const email = text(req.body?.email).toLowerCase()
  const password = text(req.body?.password)
  if (!email || !password) return fail(res, 400, 'من فضلك أدخل البريد وكلمة المرور.')

  const user = await getStore().findUserByEmail(email)
  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    return fail(res, 401, 'البريد الإلكتروني أو كلمة المرور غير صحيحة.')
  }
  res.json({ token: signToken(user), user: publicUser(user) })
})

router.post('/auth/register', async (req, res) => {
  const name = text(req.body?.name)
  const email = text(req.body?.email).toLowerCase()
  const phone = text(req.body?.phone)
  const password = text(req.body?.password)
  if (!name) return fail(res, 400, 'من فضلك أدخل الاسم بالكامل.')
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail(res, 400, 'البريد الإلكتروني غير صحيح.')
  if (password.length < 8) return fail(res, 400, 'كلمة المرور يجب أن تكون 8 أحرف على الأقل.')

  const store = getStore()
  if (await store.findUserByEmail(email)) return fail(res, 409, 'هذا البريد مسجّل بالفعل.')

  const user = await store.createUser({ name, email, phone, password })
  res.status(201).json({ token: signToken(user), user: publicUser(user) })
})

router.get('/auth/me', requireAuth, async (req: AuthedRequest, res) => {
  const user = await currentUser(req)
  if (!user) return fail(res, 401, 'المستخدم غير موجود.')
  res.json({ user: publicUser(user) })
})

router.get('/restaurants', optionalAuth, async (req: AuthedRequest, res) => {
  const includeSuspended = req.query.all === 'true' && req.auth?.role === 'admin'
  res.json(await getStore().getRestaurants(!includeSuspended))
})

router.get('/restaurants/:id', async (req, res) => {
  const restaurant = await getStore().getRestaurant(param(req.params.id))
  if (!restaurant) return fail(res, 404, 'المطعم غير موجود.')
  res.json(restaurant)
})

router.get('/menu', async (req, res) => {
  const restaurantId = text(req.query.restaurantId) || undefined
  res.json(await getStore().getMenu(restaurantId))
})

router.post('/menu', requireAuth, requireRole('restaurant', 'admin'), async (req: AuthedRequest, res) => {
  const user = await currentUser(req)
  if (!user) return fail(res, 401, 'غير مسجّل الدخول.')
  const body = req.body ?? {}
  const name = text(body.name)
  const price = Number(body.price)
  const restaurantId = user.role === 'restaurant' ? user.restaurantId : text(body.restaurantId)
  if (!restaurantId) return fail(res, 400, 'المطعم غير محدد.')
  if (!name) return fail(res, 400, 'اسم الصنف مطلوب.')
  if (!Number.isFinite(price) || price <= 0) return fail(res, 400, 'سعر الصنف غير صحيح.')
  if (!(await getStore().getRestaurant(restaurantId))) return fail(res, 404, 'المطعم غير موجود.')

  const item: Omit<MenuItem, 'id'> = {
    restaurantId,
    name,
    description: text(body.description),
    price,
    category: text(body.category) || 'الوجبات',
    emoji: text(body.emoji) || '🍽️',
    image: text(body.image) || undefined,
    available: body.available !== false,
  }
  res.status(201).json(await getStore().createMenuItem(item))
})

router.patch('/menu/:id', requireAuth, requireRole('restaurant', 'admin'), async (req: AuthedRequest, res) => {
  const user = await currentUser(req)
  const id = param(req.params.id)
  const existing = await getStore().getMenuItem(id)
  if (!user) return fail(res, 401, 'غير مسجّل الدخول.')
  if (!existing) return fail(res, 404, 'الصنف غير موجود.')
  if (user.role === 'restaurant' && existing.restaurantId !== user.restaurantId) {
    return fail(res, 403, 'هذا الصنف لا يخص مطعمك.')
  }

  const allowed: (keyof MenuItem)[] = ['name', 'description', 'price', 'category', 'emoji', 'image', 'available']
  const patch: Partial<MenuItem> = {}
  for (const key of allowed) {
    if (req.body?.[key] !== undefined) {
      ;(patch as Record<string, unknown>)[key] = req.body[key]
    }
  }
  if (patch.price !== undefined) patch.price = Number(patch.price)
  res.json(await getStore().updateMenuItem(id, patch))
})

router.post('/orders', optionalAuth, async (req: AuthedRequest, res) => {
  const user = await currentUser(req)
  const body = req.body ?? {}
  const restaurantId = text(body.restaurantId)
  const customerName = text(body.customerName) || user?.name || ''
  const phone = text(body.phone)
  const address = text(body.address)
  const items = Array.isArray(body.items) ? (body.items as OrderItem[]) : []
  if (!restaurantId) return fail(res, 400, 'المطعم غير محدد.')
  if (!customerName || !phone || !address) return fail(res, 400, 'بيانات التوصيل غير مكتملة.')
  if (items.length === 0) return fail(res, 400, 'لا يمكن إنشاء طلب بدون أصناف.')

  const restaurant = await getStore().getRestaurant(restaurantId)
  if (!restaurant) return fail(res, 404, 'المطعم غير موجود.')

  const total = Number(body.total)
  const order: Omit<Order, 'id' | 'createdAt'> = {
    restaurantId,
    restaurantName: restaurant.name,
    customerId: user?.role === 'customer' ? user.id : undefined,
    customerEmail: user?.role === 'customer' ? user.email : undefined,
    customerName,
    phone,
    address,
    note: text(body.note) || undefined,
    items: items.map((item) => ({
      name: text(item.name),
      qty: Math.max(1, Number(item.qty) || 1),
      price: Number(item.price) || 0,
    })),
    total: Number.isFinite(total) && total >= 0 ? total : 0,
    status: 'new',
    deliveryFee: restaurant.deliveryFee ?? DEFAULT_DELIVERY_FEE,
    deliveryCode: String(randomInt(1000, 10000)),
  }
  res.status(201).json(await getStore().createOrder(order))
})

router.get('/orders', requireAuth, async (req: AuthedRequest, res) => {
  const user = await currentUser(req)
  if (!user) return fail(res, 401, 'غير مسجّل الدخول.')
  const store = getStore()
  if (user.role === 'admin') return res.json(await store.getOrders({}))
  if (user.role === 'restaurant') {
    const orders = await store.getOrders({ restaurantId: user.restaurantId ?? '' })
    return res.json(orders.map((order) => viewOrder(order, user)))
  }
  if (user.role === 'courier') {
    const orders = await store.getOrders({ courierId: user.id })
    return res.json(orders.map((order) => viewOrder(order, user)))
  }
  const orders = await store.getOrders({ customerEmail: user.email })
  res.json(orders.map((order) => ({ ...order, mine: true })))
})

router.get('/orders/available', requireAuth, requireRole('courier'), async (req: AuthedRequest, res) => {
  const user = await currentUser(req)
  const orders = await getStore().getOrders({ status: 'readyForPickup', availableOnly: true })
  res.json(orders.map((order) => viewOrder(order, user)))
})

router.get('/orders/mine', requireAuth, requireRole('courier'), async (req: AuthedRequest, res) => {
  const user = await currentUser(req)
  if (!user) return fail(res, 401, 'غير مسجّل الدخول.')
  const orders = await getStore().getOrders({ courierId: user.id })
  res.json(orders.map((order) => viewOrder(order, user)))
})

router.get('/orders/:id/track', optionalAuth, async (req: AuthedRequest, res) => {
  const user = await currentUser(req)
  const store = getStore()
  const order = await store.getOrder(param(req.params.id))
  if (!order) return fail(res, 404, 'لم نجد طلبًا بهذا الرقم.')
  const restaurant = await store.getRestaurant(order.restaurantId)
  const owner = isOrderOwner(order, user)
  const staff =
    user?.role === 'admin' ||
    (user?.role === 'restaurant' && user.restaurantId === order.restaurantId) ||
    (user?.role === 'courier' && order.courierId === user.id)

  // صفحة التتبع عامة برقم الطلب، لذلك بيانات العميل الشخصية تظهر لصاحب الطلب والفريق فقط.
  res.json({
    id: order.id,
    status: order.status,
    restaurantId: order.restaurantId,
    restaurantName: order.restaurantName,
    restaurantImage: restaurant?.image,
    items: order.items,
    total: order.total,
    deliveryFee: order.deliveryFee ?? restaurant?.deliveryFee ?? DEFAULT_DELIVERY_FEE,
    createdAt: order.createdAt,
    readyAt: order.readyAt,
    acceptedAt: order.acceptedAt,
    pickedUpAt: order.pickedUpAt,
    deliveredAt: order.deliveredAt,
    courierName: order.courierName,
    courierPhone: order.status === 'onway' ? order.courierPhone : undefined,
    courierProgress: order.status === 'delivered' ? 100 : order.courierProgress ?? 0,
    courierLocation: order.courierLocation,
    rating: order.rating,
    etaMinutes: etaMinutes(order, restaurant),
    address: owner || staff ? order.address : undefined,
    customerName: owner || staff ? order.customerName : undefined,
    deliveryCode: owner || user?.role === 'admin' ? order.deliveryCode : undefined,
    canRate: owner && order.status === 'delivered' && !order.rating,
  })
})

router.post('/orders/:id/claim', requireAuth, requireRole('courier'), async (req: AuthedRequest, res) => {
  const user = await currentUser(req)
  if (!user) return fail(res, 401, 'غير مسجّل الدخول.')
  const active = await getStore().getOrders({ courierId: user.id, status: 'onway' })
  if (active.length > 0) return fail(res, 409, 'أنهِ توصيل طلبك الحالي أولًا قبل استلام طلب جديد.')
  const order = await getStore().claimOrder(param(req.params.id), {
    id: user.id,
    name: user.name,
    phone: user.phone,
  })
  if (!order) return fail(res, 409, 'الطلب غير متاح للاستلام أو تم استلامه بالفعل.')
  res.json(viewOrder(order, user))
})

router.post('/orders/:id/location', requireAuth, requireRole('courier'), async (req: AuthedRequest, res) => {
  const user = await currentUser(req)
  if (!user) return fail(res, 401, 'غير مسجّل الدخول.')
  const store = getStore()
  const id = param(req.params.id)
  const order = await store.getOrder(id)
  if (!order || order.courierId !== user.id || order.status !== 'onway') {
    return fail(res, 409, 'لا يمكن تحديث موقع طلب ليس في الطريق معك.')
  }
  const patch: Partial<Order> = {}
  const progress = Number(req.body?.progress)
  if (Number.isFinite(progress)) patch.courierProgress = Math.min(99, Math.max(0, Math.round(progress)))
  const lat = Number(req.body?.lat)
  const lng = Number(req.body?.lng)
  if (Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180) {
    patch.courierLocation = { lat, lng, updatedAt: new Date().toISOString() }
  }
  if (Object.keys(patch).length === 0) return fail(res, 400, 'لا توجد بيانات موقع صالحة.')
  const updated = await store.patchOrder(id, patch)
  res.json(updated ? viewOrder(updated, user) : undefined)
})

router.post('/orders/:id/deliver', requireAuth, requireRole('courier'), async (req: AuthedRequest, res) => {
  const user = await currentUser(req)
  if (!user) return fail(res, 401, 'غير مسجّل الدخول.')
  const store = getStore()
  const id = param(req.params.id)
  const existing = await store.getOrder(id)
  if (!existing || existing.courierId !== user.id || existing.status !== 'onway') {
    return fail(res, 409, 'الطلب ليس مسندًا إليك أو ليس في الطريق.')
  }
  if (existing.deliveryCode && text(req.body?.code) !== existing.deliveryCode) {
    return fail(res, 400, 'كود التسليم غير صحيح. اطلب الكود المكوّن من 4 أرقام من العميل.')
  }
  const order = await store.markOrderDelivered(id, user.id)
  if (!order) return fail(res, 409, 'الطلب ليس مسندًا إليك أو ليس في الطريق.')
  const finished = (await store.patchOrder(id, { courierProgress: 100 })) ?? order
  res.json(viewOrder(finished, user))
})

router.post('/orders/:id/rate', requireAuth, requireRole('customer'), async (req: AuthedRequest, res) => {
  const user = await currentUser(req)
  if (!user) return fail(res, 401, 'غير مسجّل الدخول.')
  const store = getStore()
  const id = param(req.params.id)
  const order = await store.getOrder(id)
  if (!order || !isOrderOwner(order, user)) return fail(res, 404, 'الطلب غير موجود.')
  if (order.status !== 'delivered') return fail(res, 409, 'يمكن التقييم بعد استلام الطلب فقط.')
  if (order.rating) return fail(res, 409, 'تم تقييم هذا الطلب من قبل.')
  const stars = Math.round(Number(req.body?.stars))
  if (!Number.isFinite(stars) || stars < 1 || stars > 5) return fail(res, 400, 'التقييم يجب أن يكون من 1 إلى 5.')
  const comment = text(req.body?.comment).slice(0, 300) || undefined
  const updated = await store.patchOrder(id, { rating: { stars, comment, at: new Date().toISOString() } })
  res.json(updated)
})

router.post('/orders/:id/release', requireAuth, requireRole('courier', 'admin'), async (req: AuthedRequest, res) => {
  const user = await currentUser(req)
  if (!user) return fail(res, 401, 'غير مسجّل الدخول.')
  const courierId = user.role === 'admin' ? text(req.body?.courierId) || user.id : user.id
  const order = await getStore().releaseOrder(param(req.params.id), courierId)
  if (!order) return fail(res, 409, 'لا يمكن إرجاع هذا الطلب إلى الطلبات المتاحة.')
  res.json(viewOrder(order, user))
})

router.patch('/orders/:id/status', requireAuth, requireRole('restaurant', 'admin'), async (req: AuthedRequest, res) => {
  const user = await currentUser(req)
  const status = text(req.body?.status) as OrderStatus
  if (!user) return fail(res, 401, 'غير مسجّل الدخول.')
  if (!orderStatuses.includes(status)) return fail(res, 400, 'حالة الطلب غير صحيحة.')

  const id = param(req.params.id)
  const order = await getStore().getOrder(id)
  if (!order) return fail(res, 404, 'الطلب غير موجود.')
  if (user.role === 'restaurant' && order.restaurantId !== user.restaurantId) {
    return fail(res, 403, 'هذا الطلب لا يخص مطعمك.')
  }
  const allowed = user.role === 'admin' ? orderStatuses : statusTransitions[order.status]
  if (!allowed.includes(status)) {
    return fail(res, 409, 'لا يمكن تغيير الطلب من الحالة الحالية إلى هذه الحالة.')
  }
  const updated = await getStore().updateOrderStatus(id, status)
  res.json(updated ? viewOrder(updated, user) : updated)
})

router.get('/users', requireAuth, requireRole('admin'), async (_req, res) => {
  const store = getStore()
  const [users, orders] = await Promise.all([store.getUsers(), store.getOrders({})])
  res.json(
    users.map((user) => ({
      ...user,
      orders: orders.filter((order) => order.customerEmail?.toLowerCase() === user.email.toLowerCase()).length,
    })),
  )
})

router.get('/couriers', requireAuth, requireRole('admin'), async (_req, res) => {
  const store = getStore()
  const [users, orders] = await Promise.all([store.getUsers(), store.getOrders({})])
  res.json(
    users
      .filter((user) => user.role === 'courier')
      .map((courier) => {
        const mine = orders.filter((order) => order.courierId === courier.id)
        const delivered = mine.filter((order) => order.status === 'delivered')
        const ratings = delivered.map((order) => order.rating?.stars).filter((stars): stars is number => !!stars)
        const active = mine.find((order) => order.status === 'onway')
        return {
          ...courier,
          activeOrderId: active?.id,
          activeProgress: active?.courierProgress ?? 0,
          delivered: delivered.length,
          earnings: delivered.reduce((sum, order) => sum + (order.deliveryFee ?? DEFAULT_DELIVERY_FEE), 0),
          rating: ratings.length ? Number((ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1)) : null,
          ratingsCount: ratings.length,
        }
      }),
  )
})

router.get('/join-requests', requireAuth, requireRole('admin'), async (_req, res) => {
  res.json(await getStore().getJoinRequests(true))
})

router.post('/join-requests', async (req, res) => {
  const name = text(req.body?.name)
  const owner = text(req.body?.owner)
  const type = text(req.body?.type)
  const emoji = text(req.body?.emoji) || '🏪'
  const phone = text(req.body?.phone) || undefined
  if (!name || !owner || !type) return fail(res, 400, 'من فضلك أكمل اسم المطعم واسم المالك ونوع المأكولات.')
  const input: Omit<JoinRequest, 'id' | 'status' | 'date'> = { name, owner, type, emoji, phone }
  res.status(201).json(await getStore().createJoinRequest(input))
})

router.post('/join-requests/:id/approve', requireAuth, requireRole('admin'), async (req, res) => {
  const result = await getStore().approveJoinRequest(param(req.params.id))
  if (!result.request || !result.restaurant) return fail(res, 404, 'طلب الانضمام غير موجود أو تمت مراجعته.')
  res.json(result)
})

router.post('/join-requests/:id/reject', requireAuth, requireRole('admin'), async (req, res) => {
  const request = await getStore().rejectJoinRequest(param(req.params.id))
  if (!request) return fail(res, 404, 'طلب الانضمام غير موجود.')
  res.json(request)
})

router.patch('/restaurants/:id/status', requireAuth, requireRole('admin'), async (req, res) => {
  const restaurant = await getStore().toggleRestaurantStatus(param(req.params.id))
  if (!restaurant) return fail(res, 404, 'المطعم غير موجود.')
  res.json(restaurant as Restaurant)
})

// مؤقت: تنظيف بيانات التيست (أدمن فقط).
router.post('/admin/clear-test-data', requireAuth, requireRole('admin'), async (_req, res) => {
  if (getStoreKind() !== 'mongodb') return fail(res, 409, 'MongoDB only')
  const orders = await OrderModel.deleteMany({})
  const dishes = await MenuItemModel.deleteMany({ name: 'صنف تيست' })
  const users = await UserModel.deleteMany({ email: /@test\.eg$/ })
  const requests = await JoinRequestModel.deleteMany({ name: 'مطعم تيست' })
  res.json({ orders: orders.deletedCount, dishes: dishes.deletedCount, users: users.deletedCount, requests: requests.deletedCount })
})

export { router }
