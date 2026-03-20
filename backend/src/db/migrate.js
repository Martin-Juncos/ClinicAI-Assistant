import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { getDatabaseCapabilities, resetDatabaseCapabilitiesCache } from "./capabilities.js";
import { getPool } from "./pool.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const migrationsDirectory = path.resolve(__dirname, "migrations");

async function ensureMigrationsTable(client) {
  await client.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL UNIQUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
}

async function runMigrations() {
  const pool = getPool();
  const client = await pool.connect();

  try {
    resetDatabaseCapabilitiesCache();
    await ensureMigrationsTable(client);
    const capabilities = await getDatabaseCapabilities(client, {
      refresh: true,
    });

    const files = (await fs.readdir(migrationsDirectory))
      .filter((file) => file.endsWith(".sql"))
      .sort();

    for (const file of files) {
      const alreadyApplied = await client.query(
        "SELECT 1 FROM schema_migrations WHERE name = $1 LIMIT 1",
        [file],
      );

      if (alreadyApplied.rowCount) {
        continue;
      }

      let sql = await fs.readFile(path.join(migrationsDirectory, file), "utf8");

      sql = sql
        .replaceAll(
          "__CREATE_VECTOR_EXTENSION__",
          capabilities.vectorAvailable
            ? "CREATE EXTENSION IF NOT EXISTS vector;"
            : "-- vector extension unavailable in this environment",
        )
        .replaceAll(
          "__CREATE_PGCRYPTO_EXTENSION__",
          capabilities.pgcryptoAvailable
            ? "CREATE EXTENSION IF NOT EXISTS pgcrypto;"
            : "-- pgcrypto extension unavailable in this environment",
        )
        .replaceAll(
          "__DOCUMENT_ID_DEFAULT__",
          capabilities.pgcryptoAvailable
            ? "UUID PRIMARY KEY DEFAULT gen_random_uuid()"
            : "UUID PRIMARY KEY",
        )
        .replaceAll(
          "__CHUNK_ID_DEFAULT__",
          capabilities.pgcryptoAvailable
            ? "UUID PRIMARY KEY DEFAULT gen_random_uuid()"
            : "UUID PRIMARY KEY",
        )
        .replaceAll(
          "__MESSAGE_ID_DEFAULT__",
          capabilities.pgcryptoAvailable
            ? "UUID PRIMARY KEY DEFAULT gen_random_uuid()"
            : "UUID PRIMARY KEY",
        )
        .replaceAll(
          "__EMBEDDING_COLUMN_TYPE__",
          capabilities.usePgVector ? "VECTOR(1536)" : "JSONB",
        )
        .replaceAll(
          "__VECTOR_INDEX_SQL__",
          capabilities.usePgVector
            ? `
CREATE INDEX IF NOT EXISTS document_chunks_embedding_cosine_idx
  ON document_chunks
  USING ivfflat (embedding vector_cosine_ops)
  WITH (lists = 100);`
            : "-- vector index disabled because pgvector is unavailable",
        );

      await client.query("BEGIN");
      await client.query(sql);
      await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [
        file,
      ]);
      await client.query("COMMIT");

      console.log(`Applied migration: ${file}`);
    }
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

runMigrations().catch((error) => {
  console.error("Migration failed.");
  console.error(error);
  process.exit(1);
});
