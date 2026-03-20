import { getDatabaseCapabilities } from "../db/capabilities.js";
import { getPool } from "../db/pool.js";
import { cosineSimilarity } from "../utils/embeddingMath.js";
import { toPgVector } from "../utils/vector.js";

export async function findRelevantChunks(vector, options = {}, db = getPool()) {
  const limit = options.limit ?? 5;
  const capabilities = await getDatabaseCapabilities(db);

  if (!capabilities.usePgVector) {
    const result = await db.query(
      `
        SELECT
          dc.id,
          dc.document_id,
          dc.chunk_index,
          dc.content,
          dc.metadata,
          dc.embedding,
          d.title,
          d.source_name
        FROM document_chunks dc
        INNER JOIN documents d ON d.id = dc.document_id
        WHERE d.status = 'ready'
      `,
    );

    return result.rows
      .map((row) => ({
        id: row.id,
        documentId: row.document_id,
        chunkIndex: row.chunk_index,
        content: row.content,
        metadata: row.metadata ?? {},
        title: row.title,
        sourceName: row.source_name,
        similarity: cosineSimilarity(vector, row.embedding),
      }))
      .sort((left, right) => right.similarity - left.similarity)
      .slice(0, limit);
  }

  const result = await db.query(
    `
      SELECT
        dc.id,
        dc.document_id,
        dc.chunk_index,
        dc.content,
        dc.metadata,
        d.title,
        d.source_name,
        1 - (dc.embedding <=> $1::vector) AS similarity
      FROM document_chunks dc
      INNER JOIN documents d ON d.id = dc.document_id
      WHERE d.status = 'ready'
      ORDER BY dc.embedding <=> $1::vector
      LIMIT $2
    `,
    [toPgVector(vector), limit],
  );

  return result.rows.map((row) => ({
    id: row.id,
    documentId: row.document_id,
    chunkIndex: row.chunk_index,
    content: row.content,
    metadata: row.metadata ?? {},
    title: row.title,
    sourceName: row.source_name,
    similarity: Number(row.similarity),
  }));
}
