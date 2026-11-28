import express from 'express'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import mongoose from 'mongoose'
import { config } from './config.js'
import { sessionMiddleware } from './session.js'
import { requestLogger } from './middleware/logger.js'
import { securityHeaders, apiLimiter } from './middleware/security.js'
import { rejectNoSqlOperators } from './middleware/sanitize.js'
import { verifyCsrf } from './middleware/csrf.js'
import { errorHandler, notFound } from './middleware/errors.js'
import authRoutes from './routes/auth.js'
import userRoutes from './routes/users.js'
import taskRoutes from './routes/tasks.js'

const app = express()
app.disable('x-powered-by') // не розкриваємо технологію сервера
if (config.isProd) app.set('trust proxy', 1) // за HTTPS-проксі хостингу (secure cookie)

app.use(securityHeaders)
app.use(requestLogger)
app.use(express.json({ limit: '10kb' })) // обмеження розміру тіла запиту

const api = express.Router()
api.use(apiLimiter)
api.use(rejectNoSqlOperators)
api.use(sessionMiddleware)
api.use(verifyCsrf)
api.get('/health', (_req, res) => res.json({ status: 'ok', db: mongoose.connection.readyState === 1 }))
api.use('/auth', authRoutes)
api.use('/users', userRoutes)
api.use('/tasks', taskRoutes)
api.use(notFound)
app.use('/api', api)

// У production сервер віддає зібраний React-клієнт (папка dist)
const dist = fileURLToPath(new URL('../dist', import.meta.url))
if (existsSync(dist)) {
  app.use(express.static(dist))
  app.get('/{*path}', (_req, res) => res.sendFile('index.html', { root: dist }))
}

app.use(notFound)
app.use(errorHandler)

export default app
