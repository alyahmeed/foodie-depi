import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { joinRequestsSeed, menuSeed, ordersSeed, platformRestaurantsSeed, usersSeed } from '../data'
import { ApiError, api } from '../lib/api'
import { asset } from '../lib/format'
import type {
  CartItem,
  JoinRequest,
  MenuItem,
  Order,
  OrderStatus,
  PlatformRestaurant,
  PlatformUser,
  Restaurant,
} from '../types'
import { useAuth } from './AuthContext'

interface PlaceOrderInput {
  items: CartItem[]
  meta: { restaurantId: string; restaurantName: string; deliveryFee: number }
  customerName: string
  phone: string
  address: string
  note?: string
  total: number
}

interface DataContextValue {
  restaurants: Restaurant[]
  menuItems: MenuItem[]
  orders: Order[]
  platformRestaurants: PlatformRestaurant[]
  joinRequests: JoinRequest[]
  users: PlatformUser[]
  apiOnline: boolean
  refresh: () => Promise<void>
  placeOrder: (input: PlaceOrderInput) => Promise<Order>
  updateOrderStatus: (id: string, status: OrderStatus) => Promise<void>
  addMenuItem: (input: {
    restaurantId: string
    name: string
    price: number
    category: string
    description: string
    emoji?: string
  }) => Promise<void>
  toggleMenuItem: (id: string) => Promise<void>
  updateMenuItem: (id: string, patch: Partial<MenuItem>) => Promise<void>
  toggleRestaurantStatus: (id: string) => Promise<void>
  approveJoinRequest: (id: string) => Promise<void>
  rejectJoinRequest: (id: string) => Promise<void>
}

const DataContext = createContext<DataContextValue | null>(null)

const STORAGE = {
  orders: 'foodie.orders.v1',
  menu: 'foodie.menu.v1',
  platform: 'foodie.platform-restaurants.v1',
  requests: 'foodie.join-requests.v1',
}

const roleLabels: Record<string, string> = {
  customer: 'عميل',
  restaurant: 'مطعم',
  admin: 'Super Admin',
  courier: 'مندوب',
}

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function localizeImage(value?: string): string | undefined {
  if (!value) return value
  const marker = '/images/'
  const index = value.indexOf(marker)
  return index >= 0 ? asset(value.slice(index + marker.length)) : value
}

function normalizeRestaurant(restaurant: PlatformRestaurant): PlatformRestaurant {
  return { ...restaurant, image: localizeImage(restaurant.image) ?? restaurant.image }
}

function normalizeMenuItem(item: MenuItem): MenuItem {
  return { ...item, image: localizeImage(item.image) }
}

function normalizeUser(user: {
  id: string
  name: string
  email: string
  role: string
  status?: string
  orders?: number
}): PlatformUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: roleLabels[user.role] ?? user.role,
    status: user.status ?? 'نشط',
    orders: user.orders ?? 0,
  }
}

export function DataProvider({ children }: { children: ReactNode }) {
  const { user, token } = useAuth()
  const role = user?.role
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => loadStored(STORAGE.menu, menuSeed))
  const [orders, setOrders] = useState<Order[]>(() => loadStored(STORAGE.orders, ordersSeed))
  const [platformRestaurants, setPlatformRestaurants] = useState<PlatformRestaurant[]>(() =>
    loadStored(STORAGE.platform, platformRestaurantsSeed),
  )
  const [joinRequests, setJoinRequests] = useState<JoinRequest[]>(() =>
    loadStored(STORAGE.requests, joinRequestsSeed),
  )
  const [users, setUsers] = useState<PlatformUser[]>(usersSeed)
  const [apiOnline, setApiOnline] = useState(false)
  const loadedOnce = useRef(false)

  useEffect(() => {
    localStorage.setItem(STORAGE.orders, JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    localStorage.setItem(STORAGE.menu, JSON.stringify(menuItems))
  }, [menuItems])

  useEffect(() => {
    localStorage.setItem(STORAGE.platform, JSON.stringify(platformRestaurants))
  }, [platformRestaurants])

  useEffect(() => {
    localStorage.setItem(STORAGE.requests, JSON.stringify(joinRequests))
  }, [joinRequests])

  const refresh = useCallback(async () => {
    try {
      const [restaurantList, menu] = await Promise.all([
        api.getRestaurants(role === 'admin'),
        api.getMenu(),
      ])
      setPlatformRestaurants(restaurantList.map(normalizeRestaurant))
      setMenuItems(menu.map(normalizeMenuItem))

      if (token) {
        const orderList = await api.getOrders()
        setOrders(orderList.map((order) => ({ ...order, mine: role === 'customer' ? true : order.mine })))
        if (role === 'admin') {
          const [requests, userList] = await Promise.all([api.getJoinRequests(), api.getUsers()])
          setJoinRequests(requests)
          setUsers(userList.map(normalizeUser))
        }
      } else {
        setOrders([])
      }
      setApiOnline(true)
      loadedOnce.current = true
    } catch (error) {
      setApiOnline(false)
      if (!loadedOnce.current) {
        setPlatformRestaurants(loadStored(STORAGE.platform, platformRestaurantsSeed))
        setMenuItems(loadStored(STORAGE.menu, menuSeed))
        setOrders(loadStored(STORAGE.orders, ordersSeed))
        setJoinRequests(loadStored(STORAGE.requests, joinRequestsSeed))
      }
      if (!(error instanceof ApiError) || error.status !== 0) {
        console.warn('تعذّر تحميل بيانات Foodie من السيرفر:', error)
      }
    }
  }, [token, role])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const restaurants = useMemo(
    () => platformRestaurants.filter((restaurant) => restaurant.status === 'active'),
    [platformRestaurants],
  )

  const placeOrder = useCallback(
    async (input: PlaceOrderInput): Promise<Order> => {
      const payload = {
        restaurantId: input.meta.restaurantId,
        customerName: input.customerName,
        phone: input.phone,
        address: input.address,
        note: input.note,
        items: input.items.map((line) => ({ name: line.name, qty: line.qty, price: line.price })),
        total: input.total,
      }

      try {
        const created = await api.createOrder(payload)
        const order: Order = { ...created, mine: role === 'customer' ? true : created.mine }
        setOrders((current) => [order, ...current.filter((entry) => entry.id !== order.id)])
        setApiOnline(true)
        return order
      } catch (error) {
        if (error instanceof ApiError && error.status > 0) throw error
        const fallback: Order = {
          id: `FD-${Math.floor(2000 + Math.random() * 8000)}`,
          restaurantId: input.meta.restaurantId,
          restaurantName: input.meta.restaurantName,
          customerName: input.customerName,
          phone: input.phone,
          address: input.address,
          note: input.note,
          items: payload.items,
          total: input.total,
          status: 'new',
          createdAt: 'الآن',
          mine: true,
        }
        setOrders((current) => [fallback, ...current])
        return fallback
      }
    },
    [role],
  )

  const updateOrderStatus = useCallback(async (id: string, status: OrderStatus) => {
    setOrders((current) => current.map((order) => (order.id === id ? { ...order, status } : order)))
    try {
      const updated = await api.updateOrderStatus(id, status)
      setOrders((current) => current.map((order) => (order.id === id ? { ...order, ...updated } : order)))
      setApiOnline(true)
    } catch (error) {
      if (!(error instanceof ApiError) || error.status !== 0) {
        console.warn('فشل تحديث حالة الطلب', error)
        // السيرفر رفض التغيير (مثلًا انتقال غير مسموح) — رجّع الحالة الحقيقية.
        void refresh()
      }
    }
  }, [refresh])

  const addMenuItem = useCallback(
    async (input: {
      restaurantId: string
      name: string
      price: number
      category: string
      description: string
      emoji?: string
    }) => {
      const tempId = `m-new-${Date.now()}`
      const optimistic: MenuItem = {
        id: tempId,
        restaurantId: input.restaurantId,
        name: input.name,
        description: input.description,
        price: input.price,
        category: input.category || 'الوجبات',
        emoji: input.emoji || '🍽️',
        available: true,
      }
      setMenuItems((current) => [optimistic, ...current])

      try {
        const created = await api.createMenuItem({
          restaurantId: input.restaurantId,
          name: input.name,
          description: input.description,
          price: input.price,
          category: input.category || 'الوجبات',
          emoji: input.emoji || '🍽️',
          available: true,
        })
        setMenuItems((current) =>
          current.map((item) => (item.id === tempId ? normalizeMenuItem(created) : item)),
        )
        setApiOnline(true)
      } catch (error) {
        if (!(error instanceof ApiError) || error.status !== 0) {
          setMenuItems((current) => current.filter((item) => item.id !== tempId))
          console.warn('فشل إضافة الصنف', error)
        }
      }
    },
    [],
  )

  const updateMenuItem = useCallback(async (id: string, patch: Partial<MenuItem>) => {
    setMenuItems((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)))
    try {
      const updated = await api.updateMenuItem(id, patch)
      setMenuItems((current) => current.map((item) => (item.id === id ? normalizeMenuItem(updated) : item)))
      setApiOnline(true)
    } catch (error) {
      if (!(error instanceof ApiError) || error.status !== 0) console.warn('فشل تحديث الصنف', error)
    }
  }, [])

  const toggleMenuItem = useCallback(
    async (id: string) => {
      const item = menuItems.find((entry) => entry.id === id)
      if (!item) return
      await updateMenuItem(id, { available: !item.available })
    },
    [menuItems, updateMenuItem],
  )

  const toggleRestaurantStatus = useCallback(async (id: string) => {
    setPlatformRestaurants((current) =>
      current.map((restaurant) =>
        restaurant.id === id
          ? { ...restaurant, status: restaurant.status === 'active' ? 'suspended' : 'active' }
          : restaurant,
      ),
    )
    try {
      const updated = await api.toggleRestaurantStatus(id)
      setPlatformRestaurants((current) =>
        current.map((restaurant) => (restaurant.id === id ? normalizeRestaurant(updated) : restaurant)),
      )
      setApiOnline(true)
    } catch (error) {
      if (!(error instanceof ApiError) || error.status !== 0) console.warn('فشل تحديث حالة المطعم', error)
    }
  }, [])

  const approveJoinRequest = useCallback(
    async (id: string) => {
      const request = joinRequests.find((entry) => entry.id === id)
      if (!request) return
      try {
        const result = await api.approveJoinRequest(id)
        setPlatformRestaurants((current) => [normalizeRestaurant(result.restaurant), ...current])
        setJoinRequests((current) => current.filter((entry) => entry.id !== id))
        setApiOnline(true)
      } catch (error) {
        if (!(error instanceof ApiError) || error.status !== 0) {
          console.warn('فشل اعتماد طلب الانضمام', error)
          return
        }
        const newRestaurant: PlatformRestaurant = {
          id: `r-new-${Date.now()}`,
          name: request.name,
          cuisine: request.type,
          categories: [],
          rating: 0,
          reviews: 0,
          deliveryTime: 35,
          deliveryFee: 10,
          minOrder: 40,
          branches: 1,
          image: asset('home-2.jpg'),
          badge: 'جديد',
          description: 'مطعم انضم حديثًا إلى منصة Foodie.',
          status: 'active',
          owner: request.owner,
        }
        setPlatformRestaurants((list) => [newRestaurant, ...list])
        setJoinRequests((current) => current.filter((entry) => entry.id !== id))
      }
    },
    [joinRequests],
  )

  const rejectJoinRequest = useCallback(async (id: string) => {
    setJoinRequests((current) => current.filter((entry) => entry.id !== id))
    try {
      await api.rejectJoinRequest(id)
      setApiOnline(true)
    } catch (error) {
      if (!(error instanceof ApiError) || error.status !== 0) console.warn('فشل رفض طلب الانضمام', error)
    }
  }, [])

  const value = useMemo(
    () => ({
      restaurants,
      menuItems,
      orders,
      platformRestaurants,
      joinRequests,
      users,
      apiOnline,
      refresh,
      placeOrder,
      updateOrderStatus,
      addMenuItem,
      toggleMenuItem,
      updateMenuItem,
      toggleRestaurantStatus,
      approveJoinRequest,
      rejectJoinRequest,
    }),
    [
      restaurants,
      menuItems,
      orders,
      platformRestaurants,
      joinRequests,
      users,
      apiOnline,
      refresh,
      placeOrder,
      updateOrderStatus,
      addMenuItem,
      toggleMenuItem,
      updateMenuItem,
      toggleRestaurantStatus,
      approveJoinRequest,
      rejectJoinRequest,
    ],
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const context = useContext(DataContext)
  if (!context) throw new Error('useData must be used inside DataProvider')
  return context
}
