import 'dotenv/config'
import { connectDB, disconnectDB } from './db.js'
import { initStore } from './store.js'
import { JoinRequestModel, MenuItemModel, OrderModel, RestaurantModel, UserModel } from './models.js'

async function seed() {
  await connectDB()

  if (process.argv.includes('--reset')) {
    await Promise.all([
      UserModel.deleteMany({}),
      RestaurantModel.deleteMany({}),
      MenuItemModel.deleteMany({}),
      OrderModel.deleteMany({}),
      JoinRequestModel.deleteMany({}),
    ])
    console.log('🧹 تم حذف البيانات القديمة قبل إعادة الزرع')
  }

  await initStore()
  const counts = await Promise.all([
    UserModel.estimatedDocumentCount(),
    import('./models.js').then((m) => m.RestaurantModel.estimatedDocumentCount()),
    import('./models.js').then((m) => m.MenuItemModel.estimatedDocumentCount()),
    import('./models.js').then((m) => m.OrderModel.estimatedDocumentCount()),
    import('./models.js').then((m) => m.JoinRequestModel.estimatedDocumentCount()),
  ])
  console.log(`✅ البيانات جاهزة — مستخدمون: ${counts[0]}، مطاعم: ${counts[1]}، منيو: ${counts[2]}، طلبات: ${counts[3]}، طلبات انضمام: ${counts[4]}`)
  await disconnectDB()
}

seed().catch((error) => {
  console.error('فشل تهيئة البيانات:', error)
  process.exit(1)
})
