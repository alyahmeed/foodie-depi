import type { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { getStore } from './store.js'
import type { Role, User } from './types.js'

export interface TokenPayload {
  id: string
  role: Role
}

export interface AuthedRequest extends Request {
  auth?: TokenPayload
}

const secret = () => process.env.JWT_SECRET || 'foodie-dev-secret-change-me'
const roles: Role[] = ['customer', 'restaurant', 'admin', 'courier']

export function signToken(user: User): string {
  return jwt.sign({ sub: user.id, role: user.role }, secret(), { expiresIn: '7d' })
}

function readToken(req: Request): TokenPayload | null {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) return null
  try {
    const payload = jwt.verify(header.slice(7), secret())
    if (typeof payload === 'string' || !payload.sub || typeof payload.role !== 'string') return null
    if (!roles.includes(payload.role as Role)) return null
    return { id: String(payload.sub), role: payload.role as Role }
  } catch {
    return null
  }
}

export function optionalAuth(req: AuthedRequest, _res: Response, next: NextFunction): void {
  const auth = readToken(req)
  if (auth) req.auth = auth
  next()
}

export function requireAuth(req: AuthedRequest, res: Response, next: NextFunction): void {
  const auth = readToken(req)
  if (!auth) {
    res.status(401).json({ error: 'انتهت الجلسة أو غير مسجّل الدخول.' })
    return
  }
  req.auth = auth
  next()
}

export function requireRole(...roles: Role[]) {
  return (req: AuthedRequest, res: Response, next: NextFunction): void => {
    if (!req.auth) {
      res.status(401).json({ error: 'غير مسجّل الدخول.' })
      return
    }
    if (!roles.includes(req.auth.role)) {
      res.status(403).json({ error: 'لا تملك صلاحية تنفيذ هذا الإجراء.' })
      return
    }
    next()
  }
}

export async function currentUser(req: AuthedRequest): Promise<User | undefined> {
  if (!req.auth) return undefined
  return getStore().findUserById(req.auth.id)
}
