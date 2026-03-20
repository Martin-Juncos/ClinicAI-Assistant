import crypto from "node:crypto";
import path from "node:path";

import { DOCUMENT_STATUS } from "../config/constants.js";
import { getPool } from "../db/pool.js";
import {
  createDocument,
  insertDocumentChunks,
  listDocuments,
  updateDocument,
} from "../repositories/documentRepository.js";
import { AppError } from "../utils/appError.js";
import { cleanExtractedText } from "../utils/textCleaner.js";
import { splitIntoChunks } from "../utils/textChunker.js";
import { extractTextFromFile } from "./documentExtractionService.js";
import { generateEmbedding } from "./embeddingService.js";

function buildChecksum(value) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

export async function ingestDocument({ file, title }) {
  if (!file) {
    throw new AppError("Se requiere un archivo PDF o TXT.", 400, {
      code: "DOCUMENT_FILE_REQUIRED",
    });
  }

  const resolvedTitle = title?.trim() || path.parse(file.originalname).name;

  const document = await createDocument({
    sourceName: file.originalname,
    title: resolvedTitle,
    mimeType: file.mimetype,
    storagePath: file.path,
    checksum: null,
    status: DOCUMENT_STATUS.PROCESSING,
    metadata: {
      size: file.size,
    },
  });

  try {
    const extractedText = await extractTextFromFile(file);
    const cleanedText = cleanExtractedText(extractedText);

    if (!cleanedText) {
      throw new AppError(
        "No se pudo extraer contenido utilizable del documento.",
        400,
        {
          code: "EMPTY_DOCUMENT_CONTENT",
        },
      );
    }

    const checksum = buildChecksum(cleanedText);
    const chunks = splitIntoChunks(cleanedText);

    if (!chunks.length) {
      throw new AppError("No se pudieron generar fragmentos para indexar.", 400, {
        code: "CHUNKING_FAILED",
      });
    }

    const chunkPayload = [];

    for (const chunk of chunks) {
      const embedding = await generateEmbedding(chunk.content);
      chunkPayload.push({
        ...chunk,
        embedding,
        metadata: {
          title: resolvedTitle,
        },
      });
    }

    const pool = getPool();
    const client = await pool.connect();

    try {
      await client.query("BEGIN");
      await insertDocumentChunks(document.id, chunkPayload, client);
      await updateDocument(
        document.id,
        {
          extractedText: cleanedText,
          chunkCount: chunkPayload.length,
          status: DOCUMENT_STATUS.READY,
          metadata: {
            size: file.size,
            checksum,
          },
          ingestionError: null,
          checksum,
        },
        client,
      );
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }

    return updateDocument(document.id, {
      metadata: {
        size: file.size,
        checksum,
      },
      checksum,
    });
  } catch (error) {
    await updateDocument(document.id, {
      status: DOCUMENT_STATUS.FAILED,
      ingestionError: error.message,
    });
    throw error;
  }
}

export async function getDocuments() {
  return listDocuments();
}
