import { Router, type Request, type Response } from "express"
import { db } from "../db/pool.js"
import { Logger } from "../utils/logger.js"
import bcrypt from "bcryptjs"

const logger = new Logger("InstallRoutes")
const router = Router()

interface InstallRequest {
  profile: {
    fullName: string
    location: string
    email: string
    phone: string
    githubUrl: string
    linkedinUrl: string
    education: string
  }
  adminUser: {
    username: string
    password: string
  }
}

router.post("/install", async (req: Request, res: Response) => {
  logger.info("POST /install - iniciando instalacao")

  try {
    const { profile, adminUser } = req.body as InstallRequest

    if (!profile || !adminUser) {
      logger.warn("Dados incompletos na requisicao de instalacao")
      return res.status(400).json({ message: "Dados de perfil e usuario sao obrigatorios" })
    }

    const connection = await db.getConnection()

    try {
      await connection.beginTransaction()

      // 1) Hash da senha
      const passwordHash = await bcrypt.hash(adminUser.password, 10)
      logger.info("Senha do admin hasheada")

      // 2) Inserir ou atualizar perfil
      const [profileResult] = await connection.query("SELECT id FROM profiles LIMIT 1")
      const profileExists = (profileResult as unknown[]).length > 0

      if (profileExists) {
        await connection.query(
          `UPDATE profiles SET 
            full_name = ?, location = ?, email = ?, phone = ?, 
            github_url = ?, linkedin_url = ?, education_text = ?
           WHERE id = 1`,
          [
            profile.fullName,
            profile.location,
            profile.email,
            profile.phone,
            profile.githubUrl,
            profile.linkedinUrl,
            profile.education,
          ]
        )
        logger.info("Perfil atualizado")
      } else {
        await connection.query(
          `INSERT INTO profiles 
            (full_name, location, email, phone, github_url, linkedin_url, education_text)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [
            profile.fullName,
            profile.location,
            profile.email,
            profile.phone,
            profile.githubUrl,
            profile.linkedinUrl,
            profile.education,
          ]
        )
        logger.info("Perfil criado")
      }

      // 3) Inserir usuario admin
      const [userCheck] = await connection.query(
        "SELECT id FROM admin_users WHERE username = ?",
        [adminUser.username]
      )

      if ((userCheck as unknown[]).length > 0) {
        logger.warn("Usuario admin ja existe, atualizando")
        await connection.query("UPDATE admin_users SET password_hash = ? WHERE username = ?", [
          passwordHash,
          adminUser.username,
        ])
      } else {
        await connection.query("INSERT INTO admin_users (username, password_hash) VALUES (?, ?)", [
          adminUser.username,
          passwordHash,
        ])
        logger.info("Usuario admin criado")
      }

      // 4) Marcar instalacao como completa
      await connection.query(
        "UPDATE site_settings SET is_installed = 1, installed_at = NOW() WHERE id = 1"
      )
      logger.info("Status de instalacao marcado como concluido")

      await connection.commit()

      logger.info("Instalacao concluida com sucesso")
      return res.status(201).json({
        message: "Instalacao concluida com sucesso",
        timestamp: new Date().toISOString(),
      })
    } catch (error) {
      await connection.rollback()
      throw error
    } finally {
      connection.release()
    }
  } catch (error) {
    logger.error("Erro durante instalacao", error)
    return res.status(500).json({
      message: "Erro ao processar instalacao",
      error: error instanceof Error ? error.message : "Erro desconhecido",
    })
  }
})

export default router
