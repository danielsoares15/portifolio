import express from "express"
import cors from "cors"
import helmet from "helmet"
import { env } from "./config/env.js"
import { Logger } from "./utils/logger.js"
import { requestLogger } from "./middleware/request-logger.js"
import healthRoutes from "./routes/health.js"
import installRoutes from "./routes/install.js"
import authRoutes from "./routes/auth.js"

const logger = new Logger("Server")

const app = express()

// Middleware de segurança
app.use(helmet())
app.use(cors({ origin: env.corsOrigin }))

// Middleware de parsing
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Middleware de logging
app.use(requestLogger)

// Rotas
app.use("/api/health", healthRoutes)
app.use("/api/install", installRoutes)
app.use("/api/auth", authRoutes)

// 404 handler
app.use((req, res) => {
  logger.warn(`Rota nao encontrada: ${req.method} ${req.path}`)
  res.status(404).json({ message: "Rota nao encontrada" })
})

// Error handler
app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    logger.error("Erro nao tratado", err)
    res.status(500).json({
      message: "Erro interno do servidor",
      error: env.nodeEnv === "development" ? err.message : undefined,
    })
  }
)

const PORT = env.port

app.listen(PORT, () => {
  logger.info(`🚀 Servidor iniciado na porta ${PORT}`)
  logger.info(`Ambiente: ${env.nodeEnv}`)
  logger.info(`Banco de dados: ${env.db.host}:${env.db.port}/${env.db.database}`)
  logger.info(`CORS origin: ${env.corsOrigin}`)
})
