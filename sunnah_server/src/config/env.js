import dotenv from "dotenv";

dotenv.config();

function requireEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

export const env = {
  PORT: Number(process.env.PORT ?? 4000),
  NODE_ENV: process.env.NODE_ENV ?? "development",
  LOG_LEVEL: process.env.LOG_LEVEL ?? "info",

  DATABASE_URL: process.env.DATABASE_URL || null
};

// If running DB-dependent operations, we validate DATABASE_URL there.
// (Health checks + GraphQL boot can still work in “no-db” dev mode.)
export function requireDatabaseUrl() {
  if (!env.DATABASE_URL) {
    return requireEnv("DATABASE_URL");
  }
  return env.DATABASE_URL;
}
