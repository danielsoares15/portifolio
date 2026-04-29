import { config } from "dotenv"

config()

function readEnv(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`)
  }
  return value
}

export const env = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? "development",
  db: {
    host: readEnv("DB_HOST"),
    port: Number(process.env.DB_PORT ?? 3306),
    user: readEnv("DB_USER"),
    password: process.env.DB_PASSWORD ?? "",
    database: readEnv("DB_NAME"),
  },
  jwt: {
    secret: readEnv("JWT_SECRET"),
    expiresIn: process.env.JWT_EXPIRES_IN ?? "12h",
  },
  corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:3000",
}
