import { Pool } from "pg";

import { env, assertRequiredEnv } from "../config/env.js";

let pool;

export function getPool() {
  if (!pool) {
    assertRequiredEnv("DATABASE_URL", env.databaseUrl);
    pool = new Pool({
      connectionString: env.databaseUrl,
    });
  }

  return pool;
}

export async function pingDatabase() {
  const activePool = getPool();
  const result = await activePool.query("SELECT NOW() AS now");
  return result.rows[0];
}
