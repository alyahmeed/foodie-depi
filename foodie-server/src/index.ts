import { existsSync } from 'node:fs'
import { join } from 'node:path'
import express from 'express'
import { createApp, ensureReady, errorHandler } from './app.js'
import { disconnectDB } from './db.js'

const app = createApp()
const port = Number(process.env.PORT) || 4000

const clientDist = process.env.CLIENT_DIST || join(process.cwd(), '..', 'foodie-app', 'dist')
if (existsSync(join(clientDist, 'index.html'))) {
  app.use(express.static(clientDist))
  app.get(/^(?!\/api).*/, (_req, res) => {
    res.sendFile(join(clientDist, 'index.html'))
  })
  console.log(`🖥️  يخدم واجهة React من: ${clientDist}`)
}

app.use(errorHandler)

async function start() {
  await ensureReady()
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
