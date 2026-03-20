import fs from "node:fs/promises";

import { env } from "../config/env.js";
import { getDatabaseCapabilities } from "../db/capabilities.js";
import { pingDatabase } from "../db/pool.js";

export async function getHealthStatus() {
  let database = "not_configured";
  let storage = "ok";
  let vectorMode = "unknown";

  if (env.databaseUrl) {
    try {
      await pingDatabase();
      const capabilities = await getDatabaseCapabilities();
      database = "ok";
      vectorMode = capabilities.usePgVector ? "pgvector" : "jsonb_fallback";
    } catch (_error) {
      database = "error";
    }
  }

  try {
    await fs.access(env.documentStoragePath);
  } catch (_error) {
    storage = "error";
  }

  const degraded = database === "error" || storage === "error";

  return {
    status: degraded ? "degraded" : "ok",
    services: {
      database,
      storage,
      vectorMode,
      openai: env.openAiApiKey ? "configured" : "not_configured",
    },
    timestamp: new Date().toISOString(),
  };
}
