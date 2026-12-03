import mongoose from 'mongoose'

export let useMemory = false

export async function connectDB(): Promise<void> {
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
