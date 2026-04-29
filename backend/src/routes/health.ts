import { Router, type Request, type Response } from "express"
import { db } from "../db/pool.js"
import { Logger } from "../utils/logger.js"

const logger = new Logger("HealthRoutes")
const router = Router()

router.get("/health", async (req: Request, res: Response) => {
  logger.info("GET /health - verificando saude da API")

  try {
    const connection = await db.getConnection()
    await connection.ping()
    connection.release()

    logger.info("Conexao com banco de dados OK")
    return res.status(200).json({
      status: "ok",
      message: "API e banco de dados estao funcionando",
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    logger.error("Erro ao conectar ao banco de dados", error)
    return res.status(503).json({
      status: "error",
      message: "Banco de dados nao esta disponivel",
      error: error instanceof Error ? error.message : "Erro desconhecido",
      timestamp: new Date().toISOString(),
    })
  }
})

router.get("/status", async (req: Request, res: Response) => {
  logger.info("GET /status - verificando status de instalacao")

  try {
    const connection = await db.getConnection()
    const [rows] = await connection.query(
      "SELECT is_installed, installed_at FROM site_settings WHERE id = 1"
    )
    connection.release()

    const settings = (rows as unknown[])
      ? (rows as Record<string, unknown>[])[0]
      : null

    logger.info("Status de instalacao consultado", { settings })

    return res.status(200).json({
      isInstalled: settings?.is_installed === 1 || settings?.is_installed === true,
      installedAt: settings?.installed_at || null,
    })
  } catch (error) {
    logger.error("Erro ao verificar status de instalacao", error)
    return res.status(500).json({
      message: "Erro ao verificar status",
      error: error instanceof Error ? error.message : "Erro desconhecido",
    })
  }
})

export default router
