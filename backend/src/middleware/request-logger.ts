import type { Request, Response, NextFunction } from "express"
import { Logger } from "../utils/logger.js"

const logger = new Logger("HTTP")

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now()
  const originalSend = res.send

  res.send = function (data: unknown) {
    const duration = Date.now() - start
    const status = res.statusCode
    const statusColor = status >= 400 ? "ERROR" : "INFO"

    logger.info(
      `${req.method} ${req.path} - ${status} (${duration}ms)`,
      { method: req.method, path: req.path, status, duration }
    )

    return originalSend.call(this, data)
  }

  return next()
}
