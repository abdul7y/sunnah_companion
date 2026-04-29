import fs from "fs";
import path from "path";
import { getPostgresPool } from "./postgresPool.js";
import { logger } from "../utils/logger.js";

function resolveSchemaPath() {
  // src/db/initDb.js -> src/db/schema.sql
  return path.resolve(process.cwd(), "src", "db", "schema.sql");
}

async function initDb() {
  const schemaPath = resolveSchemaPath();
  const schemaSql = fs.readFileSync(schemaPath, "utf8");

  const pool = getPostgresPool();
  const client = await pool.connect();
  try {
    logger.info({ schemaPath }, "Initializing database schema");
    await client.query(schemaSql);
    logger.info("Database schema initialized");
  } finally {
    client.release();
  }
}

initDb()
  .then(() => {
    // eslint-disable-next-line no-process-exit
    process.exit(0);
  })
  .catch((err) => {
    logger.error({ err }, "DB init failed");
    // eslint-disable-next-line no-process-exit
    process.exit(1);
  });
