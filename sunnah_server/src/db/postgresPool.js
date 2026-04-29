import { Pool } from "pg";
import { requireDatabaseUrl } from "../config/env.js";

let pool;

export function getPostgresPool() {
  if (pool) return pool;

  const databaseUrl = requireDatabaseUrl();

  pool = new Pool({
    connectionString: databaseUrl,
    ssl: databaseUrl.includes("sslmode=require") ? { rejectUnauthorized: false } : undefined,
    max: 10
  });

  pool.on("error", (err) => {
    // eslint-disable-next-line no-console
    console.error("Postgres pool error:", err);
  });

  return pool;
}
