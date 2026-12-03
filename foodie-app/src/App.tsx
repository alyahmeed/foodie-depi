import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { CustomerLayout } from './components/CustomerLayout'
import { DashboardLayout } from './components/DashboardLayout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { DataProvider } from './context/DataContext'
import { ToastProvider } from './context/ToastContext'
import { AdminCouriersPage } from './pages/admin/AdminCouriersPage'
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage'
import { AdminRequestsPage } from './pages/admin/AdminRequestsPage'
import { AdminRestaurantsPage } from './pages/admin/AdminRestaurantsPage'
import { AdminUsersPage } from './pages/admin/AdminUsersPage'
import { LoginPage } from './pages/auth/LoginPage'
import { CourierPage } from './pages/courier/CourierPage'
import { CheckoutPage } from './pages/customer/CheckoutPage'
import { HomePage } from './pages/customer/HomePage'
import { JoinPage } from './pages/customer/JoinPage'
import { MyOrdersPage } from './pages/customer/MyOrdersPage'
import { RestaurantDetailPage } from './pages/customer/RestaurantDetailPage'
import { TrackOrderPage } from './pages/customer/TrackOrderPage'
import { NotFoundPage, ScrollToTop } from './pages/NotFoundPage'
import { RestaurantBranchesPage } from './pages/restaurant/RestaurantBranchesPage'
import { RestaurantMenuPage } from './pages/restaurant/RestaurantMenuPage'
import { RestaurantOrdersPage } from './pages/restaurant/RestaurantOrdersPage'
import { RestaurantOverviewPage } from './pages/restaurant/RestaurantOverviewPage'
import { RestaurantSettingsPage } from './pages/restaurant/RestaurantSettingsPage'

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <CartProvider>
            <DataProvider>
              <ScrollToTop />
              <Routes>
                <Route element={<CustomerLayout />}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/restaurant/:id" element={<RestaurantDetailPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route path="/orders" element={<MyOrdersPage />} />
                  <Route path="/track" element={<TrackOrderPage />} />
                  <Route path="/track/:id" element={<TrackOrderPage />} />
                  <Route path="/join" element={<JoinPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>

                <Route path="/login" element={<LoginPage />} />

                <Route
                  path="/courier"
                  element={
                    <ProtectedRoute role="courier">
                      <CourierPage />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/restaurant-dashboard"
                  element={
                    <ProtectedRoute role="restaurant">
                      <DashboardLayout variant="restaurant" />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<RestaurantOverviewPage />} />
                  <Route path="orders" element={<RestaurantOrdersPage />} />
                  <Route path="menu" element={<RestaurantMenuPage />} />
                  <Route path="branches" element={<RestaurantBranchesPage />} />
                  <Route path="settings" element={<RestaurantSettingsPage />} />
                </Route>

                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute role="admin">
                      <DashboardLayout variant="admin" />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<AdminOverviewPage />} />
                  <Route path="restaurants" element={<AdminRestaurantsPage />} />
                  <Route path="users" element={<AdminUsersPage />} />
                  <Route path="couriers" element={<AdminCouriersPage />} />
                  <Route path="requests" element={<AdminRequestsPage />} />
                </Route>
              </Routes>
            </DataProvider>
          </CartProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  )
}
