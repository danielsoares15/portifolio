import { db } from "./src/db/pool.js"
import { Logger } from "./src/utils/logger.js"

const logger = new Logger("TestConnection")

async function testConnection() {
  logger.info("Testando conexao com o banco de dados...")

  try {
    const connection = await db.getConnection()
    logger.info("✓ Conexao obtida com sucesso")

    await connection.ping()
    logger.info("✓ Ping ao servidor executado com sucesso")

    const [rows] = await connection.query("SELECT VERSION() as version")
    const version = (rows as unknown[])
      ? (rows as Record<string, unknown>[])[0]?.version
      : null

    logger.info(`✓ Versao do MySQL: ${version}`)

    const [tables] = await connection.query(
      "SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE()"
    )

    logger.info(`✓ Tabelas encontradas: ${(tables as unknown[]).length}`)
    ;(tables as Record<string, unknown>[]).forEach((table: Record<string, unknown>) => {
      logger.info(`  - ${table.TABLE_NAME}`)
    })

    connection.release()

    logger.info("✅ Todas as verificacoes passaram!")
    process.exit(0)
  } catch (error) {
    logger.error("❌ Erro ao conectar ao banco de dados", error)
    process.exit(1)
  }
}

testConnection()
