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

  const ready = await store.updateOrderStatus(order.id, 'readyForPickup')
  if (ready?.status !== 'readyForPickup') throw new Error('Ready-for-pickup transition failed')

  const courier = await store.findUserByEmail('courier@foodie.eg')
  if (!courier || courier.role !== 'courier') throw new Error('Demo courier not found')
  const available = await store.getOrders({ status: 'readyForPickup', availableOnly: true })
  if (!available.some((item) => item.id === order.id)) throw new Error('Order missing from available pool')

  const claimed = await store.claimOrder(order.id, { id: courier.id, name: courier.name })
  if (claimed?.status !== 'onway' || claimed.courierId !== courier.id || !claimed.acceptedAt) {
    throw new Error('Courier claim failed')
  }
  if (await store.claimOrder(order.id, { id: courier.id, name: courier.name })) {
    throw new Error('Double claim should not be allowed')
  }

  const delivered = await store.markOrderDelivered(order.id, courier.id)
  if (delivered?.status !== 'delivered' || !delivered.deliveredAt) throw new Error('Courier delivery failed')
  const mine = await store.getOrders({ courierId: courier.id })
  if (!mine.some((item) => item.id === order.id)) throw new Error('Delivered order missing from courier history')

  console.log('✅ Smoke test passed:', {
    user: user.email,
    courier: courier.email,
    restaurants: restaurants.length,
    menuItems: menu.length,
    order: delivered.id,
    status: delivered.status,
  })
  await disconnectDB()
}

smoke().catch((error) => {
  console.error('❌ Smoke test failed:', error)
  process.exit(1)
})
