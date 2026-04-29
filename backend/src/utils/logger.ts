export class Logger {
  private context: string

  constructor(context: string) {
    this.context = context
  }

  private formatTimestamp(): string {
    return new Date().toISOString()
  }

  info(message: string, data?: unknown) {
    console.log(
      `[${this.formatTimestamp()}] [${this.context}] [INFO] ${message}`,
      data ? JSON.stringify(data, null, 2) : ""
    )
  }

  error(message: string, error?: unknown) {
    console.error(
      `[${this.formatTimestamp()}] [${this.context}] [ERROR] ${message}`,
      error ? (error instanceof Error ? error.message : JSON.stringify(error)) : ""
    )
  }

  warn(message: string, data?: unknown) {
    console.warn(
      `[${this.formatTimestamp()}] [${this.context}] [WARN] ${message}`,
      data ? JSON.stringify(data, null, 2) : ""
    )
  }

  debug(message: string, data?: unknown) {
    if (process.env.NODE_ENV === "development") {
      console.debug(
        `[${this.formatTimestamp()}] [${this.context}] [DEBUG] ${message}`,
        data ? JSON.stringify(data, null, 2) : ""
      )
    }
  }
}
