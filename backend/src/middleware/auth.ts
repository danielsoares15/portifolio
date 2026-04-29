import type { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import { env } from "../config/env.js"

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token ausente" })
  }

  const token = authHeader.slice("Bearer ".length)

  try {
    const payload = jwt.verify(token, env.jwt.secret)
    if (typeof payload === "string") {
      return res.status(401).json({ message: "Token invalido" })
    }
    req.user = payload as typeof req.user
    return next()
  } catch {
    return res.status(401).json({ message: "Token invalido ou expirado" })
  }
}
