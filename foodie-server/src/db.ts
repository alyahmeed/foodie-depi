import mongoose from 'mongoose'

export let useMemory = false

export async function connectDB(): Promise<void> {
  if (mongoose.connection.readyState === 1) return
  if (!process.env.MONGODB_URI && process.env.VERCEL) {
    // على Vercel بدون قاعدة بيانات: استخدم التخزين المؤقت مباشرة بدل انتظار localhost.
    useMemory = true
    console.warn('⚠️  MONGODB_URI غير مضبوط على Vercel — يعمل السيرفر بالتخزين المؤقت في الذاكرة.')
    return
  }
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/foodie'
  mongoose.set('strictQuery', true)
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 4000 })
    console.log(`✅ MongoDB connected: ${mongoose.connection.host}`)
  } catch (error) {
    useMemory = true
    console.warn('⚠️  MongoDB غير متاح، يعمل السيرفر على storing مؤقت في الذاكرة:', (error as Error).message)
  }
}

export async function disconnectDB(): Promise<void> {
  await mongoose.disconnect()
}
