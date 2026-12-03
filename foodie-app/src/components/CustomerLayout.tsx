import type { ReactNode } from 'react'
import { Outlet } from 'react-router-dom'
import { CartDrawer } from './CartDrawer'
import { Footer } from './Footer'
import { TopBar } from './TopBar'

export function CustomerLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <TopBar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  )
}

export function PageShell({ children }: { children: ReactNode }) {
  return <div className="container-page py-8">{children}</div>
}
