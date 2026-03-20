import crypto from "node:crypto";

import { getDatabaseCapabilities } from "../db/capabilities.js";
import { getPool } from "../db/pool.js";
import { mapDocumentRow } from "../models/documentModel.js";
import { toPgVector } from "../utils/vector.js";

export async function createDocument(documentInput, db = getPool()) {
  const documentId = documentInput.id ?? crypto.randomUUID();
  const result = await db.query(
    `
      INSERT INTO documents (
        id,
        source_name,
        title,
        mime_type,
        storage_path,
        checksum,
        status,
        metadata
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb)
      RETURNING *
    `,
    [
      documentId,
      documentInput.sourceName,
      documentInput.title,
      documentInput.mimeType,
      documentInput.storagePath,
      documentInput.checksum,
      documentInput.status,
      JSON.stringify(documentInput.metadata ?? {}),
    ],
  );

  return mapDocumentRow(result.rows[0]);
}

export async function updateDocument(documentId, updates, db = getPool()) {
  const result = await db.query(
    `
      UPDATE documents
      SET
        extracted_text = COALESCE($2, extracted_text),
        status = COALESCE($3, status),
        chunk_count = COALESCE($4, chunk_count),
        metadata = COALESCE($5::jsonb, metadata),
        ingestion_error = $6,
        checksum = COALESCE($7, checksum),
        updated_at = NOW()
      WHERE id = $1
      RETURNING *
    `,
    [
      documentId,
      updates.extractedText ?? null,
      updates.status ?? null,
      updates.chunkCount ?? null,
      updates.metadata ? JSON.stringify(updates.metadata) : null,
      updates.ingestionError ?? null,
      updates.checksum ?? null,
    ],
  );

  return result.rows[0] ? mapDocumentRow(result.rows[0]) : null;
}

export async function insertDocumentChunks(documentId, chunks, db = getPool()) {
  const capabilities = await getDatabaseCapabilities(db);

  for (const chunk of chunks) {
    if (capabilities.usePgVector) {
      await db.query(
        `
          INSERT INTO document_chunks (
            id,
            document_id,
            chunk_index,
            content,
            token_estimate,
            embedding,
            metadata
          )
          VALUES ($1, $2, $3, $4, $5, $6::vector, $7::jsonb)
        `,
        [
          crypto.randomUUID(),
          documentId,
          chunk.chunkIndex,
          chunk.content,
          chunk.tokenEstimate,
          toPgVector(chunk.embedding),
          JSON.stringify(chunk.metadata ?? {}),
        ],
      );
    } else {
      await db.query(
        `
          INSERT INTO document_chunks (
            id,
            document_id,
            chunk_index,
            content,
            token_estimate,
            embedding,
            metadata
          )
          VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7::jsonb)
        `,
        [
          crypto.randomUUID(),
          documentId,
          chunk.chunkIndex,
          chunk.content,
          chunk.tokenEstimate,
          JSON.stringify(chunk.embedding),
          JSON.stringify(chunk.metadata ?? {}),
        ],
      );
    }
  }
}

export async function listDocuments(db = getPool()) {
  const result = await db.query(`
    SELECT *
    FROM documents
    ORDER BY created_at DESC
  `);

  return result.rows.map(mapDocumentRow);
}
