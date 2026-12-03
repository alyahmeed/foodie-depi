import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { ApiError, api, tokenStore } from '../lib/api'
import type { ApiUser } from '../lib/api'
import type { Role } from '../types'

export interface AuthUser {
  id?: string
  name: string
  email: string
  role: Role
  phone?: string
  restaurantId?: string
}

export interface DemoAccount {
  email: string
  password: string
  user: AuthUser
  label: string
}

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    email: 'user@foodie.eg',
    password: 'User@2026',
    label: 'حساب عميل',
    user: { id: 'u-customer', name: 'أحمد محمود', email: 'user@foodie.eg', role: 'customer', phone: '01098765432' },
  },
  {
    email: 'admin@foodie.eg',
    password: 'Admin@2026',
    label: 'مدير مطعم',
    user: {
      id: 'u-restaurant',
      name: 'خالد منصور',
      email: 'admin@foodie.eg',
      role: 'restaurant',
      restaurantId: 'r1',
      phone: '01234567890',
    },
  },
  {
    email: 'super@foodie.eg',
    password: 'Super@2026',
    label: 'صاحب السلسلة',
    user: { id: 'u-admin', name: 'سارة خالد', email: 'super@foodie.eg', role: 'admin', phone: '01555666777' },
  },
  {
    email: 'courier@foodie.eg',
    password: 'Courier@2026',
    label: 'مندوب توصيل',
    user: { id: 'u-courier', name: 'محمد السيد', email: 'courier@foodie.eg', role: 'courier', phone: '01011223344' },
  },
]

type LoginResult = { ok: true; user: AuthUser } | { ok: false; error: string }

interface AuthContextValue {
  user: AuthUser | null
  token: string | null
  login: (email: string, password: string) => Promise<LoginResult>
  quickLogin: (role: Role) => Promise<AuthUser>
  register: (name: string, email: string, phone: string, password: string) => Promise<LoginResult>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)
const STORAGE_KEY = 'foodie.user.v1'

function toAuthUser(user: ApiUser): AuthUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    phone: user.phone,
    restaurantId: user.restaurantId,
  }
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'حدث خطأ غير متوقع.'
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as AuthUser) : null
    } catch {
      return null
    }
  })
  const [token, setToken] = useState<string | null>(() => tokenStore.get())

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEY)
  }, [user])

  useEffect(() => {
    const existing = tokenStore.get()
    if (!existing) return
    let active = true
    api
      .me()
      .then(({ user: current }) => {
        if (active) setUser(toAuthUser(current))
      })
      .catch((error) => {
        if (!active) return
        if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
          tokenStore.clear()
          setToken(null)
          setUser(null)
        }
      })
    return () => {
      active = false
    }
  }, [])

  const login = useCallback(async (email: string, password: string): Promise<LoginResult> => {
    try {
      const result = await api.login(email.trim(), password)
      tokenStore.set(result.token)
      setToken(result.token)
      const current = toAuthUser(result.user)
      setUser(current)
      return { ok: true, user: current }
    } catch (error) {
      return { ok: false, error: errorMessage(error) }
    }
  }, [])

  const quickLogin = useCallback(
    async (role: Role): Promise<AuthUser> => {
      const account = DEMO_ACCOUNTS.find((entry) => entry.user.role === role) ?? DEMO_ACCOUNTS[0]
      const result = await login(account.email, account.password)
      if (!result.ok) throw new Error(result.error)
      return result.user
    },
    [login],
  )

  const register = useCallback(
    async (name: string, email: string, phone: string, password: string): Promise<LoginResult> => {
      if (password.length < 8) return { ok: false, error: 'كلمة المرور يجب أن تكون 8 أحرف على الأقل.' }
      if (!name.trim()) return { ok: false, error: 'من فضلك أدخل الاسم بالكامل.' }
      try {
        const result = await api.register({ name: name.trim(), email: email.trim(), phone, password })
        tokenStore.set(result.token)
        setToken(result.token)
        const current = toAuthUser(result.user)
        setUser(current)
        return { ok: true, user: current }
      } catch (error) {
        return { ok: false, error: errorMessage(error) }
      }
    },
    [],
  )

  const logout = useCallback(() => {
    tokenStore.clear()
    setToken(null)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, token, login, quickLogin, register, logout }),
    [user, token, login, quickLogin, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}

export const roleHome: Record<Role, string> = {
  customer: '/',
  restaurant: '/restaurant-dashboard',
  admin: '/admin',
  courier: '/courier',
}

export const roleLabel: Record<Role, string> = {
  customer: 'عميل',
  restaurant: 'مدير مطعم',
  admin: 'صاحب السلسلة',
  courier: 'مندوب توصيل',
}
