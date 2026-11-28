// Конфігурація із змінних середовища (значення за замовчуванням — лише для локальної розробки)
const env = process.env.NODE_ENV || 'development'
const isProd = env === 'production'

if (isProd && !process.env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET обовʼязковий у production')
}

export const config = {
  env,
  isProd,
  port: Number(process.env.PORT) || 3004,
  mongoUrl: process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/lab4_auth',
  sessionSecret: process.env.SESSION_SECRET || 'dev-only-secret-change-me',
  sessionTtlHours: Number(process.env.SESSION_TTL_HOURS) || 2,
  bcryptRounds: Number(process.env.BCRYPT_ROUNDS) || 12,
}
