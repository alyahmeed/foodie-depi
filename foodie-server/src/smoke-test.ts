import 'dotenv/config'
import bcrypt from 'bcryptjs'
import { connectDB, disconnectDB } from './db.js'
import { initStore } from './store.js'

async function smoke() {
  await connectDB()
  const store = await initStore()
  const user = await store.findUserByEmail('user@foodie.eg')
  if (!user) throw new Error('Demo customer not found')
  if (!bcrypt.compareSync('User@2026', user.passwordHash)) throw new Error('Password hash mismatch')

  const restaurants = await store.getRestaurants()
  if (restaurants.length === 0) throw new Error('No restaurants seeded')

  const menu = await store.getMenu('r1')
  if (menu.length === 0) throw new Error('No menu items for r1')

  const order = await store.createOrder({
    restaurantId: 'r1',
    restaurantName: 'برجر ستيشن',
    customerId: user.id,
    customerEmail: user.email,
    customerName: user.name,
    phone: '01098765432',
    address: 'عنوان اختبار',
    items: [{ name: menu[0].name, qty: 1, price: menu[0].price }],
    total: menu[0].price,
    status: 'new',
  })
  const updated = await store.updateOrderStatus(order.id, 'preparing')
  if (updated?.status !== 'preparing') throw new Error('Order status update failed')

  console.log('✅ Smoke test passed:', {
    user: user.email,
    restaurants: restaurants.length,
    menuItems: menu.length,
    order: updated.id,
    status: updated.status,
  })
  await disconnectDB()
}

smoke().catch((error) => {
  console.error('❌ Smoke test failed:', error)
  process.exit(1)
})
