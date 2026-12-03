import bcrypt from 'bcryptjs'
import { Router } from 'express'
import type { Response } from 'express'
import { currentUser, optionalAuth, requireAuth, requireRole, signToken } from './auth.js'
import type { AuthedRequest } from './auth.js'
import { publicUser } from './seed-data.js'
import { getStore, getStoreKind } from './store.js'
import type { JoinRequest, MenuItem, Order, OrderItem, OrderStatus, Restaurant } from './types.js'

const router = Router()
const orderStatuses: OrderStatus[] = ['new', 'preparing', 'onway', 'delivered', 'rejected']

function fail(res: Response, status: number, message: string) {
  return res.status(status).json({ error: message })
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function param(value: string | string[]): string {
  return Array.isArray(value) ? value[0] ?? '' : value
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
  }
  res.status(201).json(await getStore().createOrder(order))
})

router.get('/orders', requireAuth, async (req: AuthedRequest, res) => {
  const user = await currentUser(req)
  if (!user) return fail(res, 401, 'غير مسجّل الدخول.')
  const store = getStore()
  if (user.role === 'admin') return res.json(await store.getOrders({}))
  if (user.role === 'restaurant') {
    return res.json(await store.getOrders({ restaurantId: user.restaurantId ?? '' }))
  }
  const orders = await store.getOrders({ customerEmail: user.email })
  res.json(orders.map((order) => ({ ...order, mine: true })))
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
  res.json(await getStore().updateOrderStatus(id, status))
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

export { router }
