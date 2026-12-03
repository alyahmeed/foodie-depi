import 'dotenv/config'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import cors from 'cors'
import express from 'express'
import type { NextFunction, Request, Response } from 'express'
import { connectDB, disconnectDB } from './db.js'
import { router } from './routes.js'
import { initStore } from './store.js'

const app = express()
const port = Number(process.env.PORT) || 4000

const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true)
      callback(new Error(`Origin غير مسموح: ${origin}`))
    },
    credentials: true,
  }),
)
app.use(express.json({ limit: '1mb' }))

app.use('/api', router)
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'المسار غير موجود.' })
})

const clientDist = process.env.CLIENT_DIST || join(process.cwd(), '..', 'foodie-app', 'dist')
if (existsSync(join(clientDist, 'index.html'))) {
  app.use(express.static(clientDist))
  app.get(/^(?!\/api).*/, (_req, res) => {
    res.sendFile(join(clientDist, 'index.html'))
  })
  console.log(`🖥️  يخدم واجهة React من: ${clientDist}`)
}

app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error('❌ خطأ غير متوقع:', error)
  const message = error instanceof Error ? error.message : 'حدث خطأ غير متوقع.'
  res.status(500).json({ error: message })
})

async function start() {
  await connectDB()
  await initStore()
  const server = app.listen(port, () => {
    console.log(`🚀 Foodie API يعمل على http://localhost:${port}/api`)
    console.log(`❤️  فحص الحالة: http://localhost:${port}/api/health`)
  })

  const shutdown = async () => {
    console.log('\n⏹️  إيقاف السيرفر...')
    server.close()
    await disconnectDB()
    process.exit(0)
  }
  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
}

start().catch((error) => {
  console.error('فشل تشغيل السيرفر:', error)
  process.exit(1)
})

export { app }
