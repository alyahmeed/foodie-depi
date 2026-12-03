import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import type { NextFunction, Request, Response } from 'express'
import { connectDB } from './db.js'
import { router } from './routes.js'
import { initStore } from './store.js'

const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

let ready: Promise<void> | null = null

/** يتصل بقاعدة البيانات ويجهّز الـ Store مرة واحدة لكل عملية (مهم في Vercel Functions). */
export function ensureReady(): Promise<void> {
  if (!ready) {
    ready = (async () => {
      await connectDB()
      await initStore()
    })().catch((error) => {
      ready = null
      throw error
    })
  }
  return ready
}

export function createApp() {
  const app = express()

  app.use(
    cors((req, callback) => {
      const origin = req.header('Origin')
      // نفس الدومين (الواجهة والـ API على Vercel) أو origin مسموح صراحةً.
      let sameHost = false
      try {
        sameHost = Boolean(origin && new URL(origin).host === req.header('Host'))
      } catch {
        sameHost = false
      }
      if (!origin || sameHost || allowedOrigins.includes(origin)) {
        return callback(null, { origin: true, credentials: true })
      }
      callback(new Error(`Origin غير مسموح: ${origin}`))
    }),
  )
  app.use(express.json({ limit: '1mb' }))

  app.use('/api', async (_req, _res, next) => {
    try {
      await ensureReady()
      next()
    } catch (error) {
      next(error)
    }
  })
  app.use('/api', router)
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'المسار غير موجود.' })
  })

  return app
}

export function errorHandler(error: unknown, _req: Request, res: Response, _next: NextFunction) {
  void _next
  console.error('❌ خطأ غير متوقع:', error)
  const message = error instanceof Error ? error.message : 'حدث خطأ غير متوقع.'
  res.status(500).json({ error: message })
}
