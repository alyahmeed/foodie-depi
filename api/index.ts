// Vercel Function: يشغّل Foodie API (Express) على نفس دومين الواجهة تحت /api.
import { createApp, errorHandler } from '../foodie-server/src/app.js'

const app = createApp()
app.use(errorHandler)

export default app
