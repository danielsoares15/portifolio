import { Router, type Request, type Response } from "express"
import { db } from "../db/pool.js"
import { Logger } from "../utils/logger.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import { env } from "../config/env.js"
import { requireAuth } from "../middleware/auth.js"

const logger = new Logger("AuthRoutes")
const router = Router()

interface LoginRequest {
  username: string
  password: string
}

router.post("/login", async (req: Request, res: Response) => {
  logger.info("POST /login - tentativa de autenticacao")

  try {
    const { username, password } = req.body as LoginRequest

    if (!username || !password) {
      logger.warn("Credenciais incompletas recebidas")
      return res.status(400).json({ message: "Usuario e senha sao obrigatorios" })
    }

    const connection = await db.getConnection()

    try {
      const [rows] = await connection.query(
        "SELECT id, username, password_hash FROM admin_users WHERE username = ? AND is_active = 1",
        [username]
      )

      connection.release()

      const user = (rows as unknown[]).length > 0 ? (rows as Record<string, unknown>[])[0] : null

      if (!user) {
        logger.warn(`Usuario nao encontrado: ${username}`)
        return res.status(401).json({ message: "Usuario ou senha invalidos" })
      }

      const isPasswordValid = await bcrypt.compare(
        password,
        user.password_hash as string
      )

      if (!isPasswordValid) {
        logger.warn(`Senha invalida para usuario: ${username}`)
        return res.status(401).json({ message: "Usuario ou senha invalidos" })
      }

      const token = jwt.sign(
        { userId: user.id, username: user.username },
        env.jwt.secret,
        { expiresIn: env.jwt.expiresIn }
      )

      logger.info(`Login bem-sucedido para usuario: ${username}`)
      return res.status(200).json({ token })
    } catch (error) {
      connection.release()
      throw error
    }
  } catch (error) {
    logger.error("Erro durante autenticacao", error)
    return res.status(500).json({
      message: "Erro ao processar autenticacao",
      error: error instanceof Error ? error.message : "Erro desconhecido",
    })
  }
})

router.get("/me", requireAuth, async (req: Request, res: Response) => {
  logger.info(`GET /me - informacoes do usuario: ${req.user?.username}`)

  return res.status(200).json({
    userId: req.user?.userId,
    username: req.user?.username,
  })
})

export default router
