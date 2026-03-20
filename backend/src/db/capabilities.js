import { getPool } from "./pool.js";

let cachedCapabilities = null;

export async function getDatabaseCapabilities(db = getPool(), options = {}) {
  if (cachedCapabilities && !options.refresh) {
    return cachedCapabilities;
  }

  const result = await db.query(`
    SELECT
      EXISTS (
        SELECT 1
        FROM pg_available_extensions
        WHERE name = 'vector'
      ) AS vector_available,
      EXISTS (
        SELECT 1
        FROM pg_extension
        WHERE extname = 'vector'
      ) AS vector_installed,
      EXISTS (
        SELECT 1
        FROM pg_available_extensions
        WHERE name = 'pgcrypto'
      ) AS pgcrypto_available,
      EXISTS (
        SELECT 1
        FROM pg_extension
        WHERE extname = 'pgcrypto'
      ) AS pgcrypto_installed
  `);

  const row = result.rows[0];

  cachedCapabilities = {
    vectorAvailable: row.vector_available,
    vectorInstalled: row.vector_installed,
    pgcryptoAvailable: row.pgcrypto_available,
    pgcryptoInstalled: row.pgcrypto_installed,
    usePgVector: row.vector_available || row.vector_installed,
  };

  return cachedCapabilities;
}

export function resetDatabaseCapabilitiesCache() {
  cachedCapabilities = null;
}
