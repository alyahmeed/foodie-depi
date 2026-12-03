import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { roleHome, useAuth } from '../context/AuthContext'
import type { Role } from '../types'

export function ProtectedRoute({ role, children }: { role: Role; children: ReactNode }) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (user.role !== role) {
    return <Navigate to={roleHome[user.role]} replace />
  }

  return <>{children}</>
}
