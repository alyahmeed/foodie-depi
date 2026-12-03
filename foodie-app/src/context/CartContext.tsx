import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { CartItem, MenuItem, Restaurant } from '../types'

interface CartMeta {
  restaurantId: string
  restaurantName: string
  deliveryFee: number
}

interface CartContextValue {
  items: CartItem[]
  meta: CartMeta | null
  count: number
  subtotal: number
  deliveryFee: number
  total: number
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (item: MenuItem, restaurant: Restaurant) => 'added' | 'replaced'
  setQty: (id: string, qty: number) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)
const STORAGE_KEY = 'foodie.cart.v1'

interface PersistedCart {
  items: CartItem[]
  meta: CartMeta | null
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as PersistedCart).items ?? [] : []
    } catch {
      return []
    }
  })
  const [meta, setMeta] = useState<CartMeta | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as PersistedCart).meta ?? null : null
    } catch {
      return null
    }
  })
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, meta }))
  }, [items, meta])

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const addItem = useCallback(
    (item: MenuItem, restaurant: Restaurant): 'added' | 'replaced' => {
      let replaced = false
      setItems((current) => {
        const sameRestaurant = current.length > 0 && current[0].restaurantId === restaurant.id
        if (current.length > 0 && !sameRestaurant) {
          replaced = true
          return [toCartItem(item, restaurant, 1)]
        }
        const existing = current.find((line) => line.id === item.id)
        if (existing) {
          return current.map((line) => (line.id === item.id ? { ...line, qty: line.qty + 1 } : line))
        }
        return [...current, toCartItem(item, restaurant, 1)]
      })
      setMeta({ restaurantId: restaurant.id, restaurantName: restaurant.name, deliveryFee: restaurant.deliveryFee })
      return replaced ? 'replaced' : 'added'
    },
    [],
  )

  const setQty = useCallback((id: string, qty: number) => {
    setItems((current) =>
      qty <= 0 ? current.filter((line) => line.id !== id) : current.map((line) => (line.id === id ? { ...line, qty } : line)),
    )
  }, [])

  const clear = useCallback(() => {
    setItems([])
    setMeta(null)
  }, [])

  const count = useMemo(() => items.reduce((sum, line) => sum + line.qty, 0), [items])
  const subtotal = useMemo(() => items.reduce((sum, line) => sum + line.price * line.qty, 0), [items])
  const deliveryFee = items.length > 0 && meta ? meta.deliveryFee : 0
  const total = subtotal + deliveryFee

  const value = useMemo(
    () => ({
      items,
      meta,
      count,
      subtotal,
      deliveryFee,
      total,
      isOpen,
      openCart,
      closeCart,
      addItem,
      setQty,
      clear,
    }),
    [items, meta, count, subtotal, deliveryFee, total, isOpen, openCart, closeCart, addItem, setQty, clear],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

function toCartItem(item: MenuItem, restaurant: Restaurant, qty: number): CartItem {
  return {
    id: item.id,
    name: item.name,
    price: item.price,
    emoji: item.emoji,
    image: item.image,
    restaurantId: restaurant.id,
    restaurantName: restaurant.name,
    qty,
  }
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
