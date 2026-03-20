export function mapDocumentRow(row) {
  return {
    id: row.id,
    sourceName: row.source_name,
    title: row.title,
    mimeType: row.mime_type,
    storagePath: row.storage_path,
    checksum: row.checksum,
    extractedText: row.extracted_text,
    status: row.status,
    chunkCount: row.chunk_count,
    metadata: row.metadata ?? {},
    ingestionError: row.ingestion_error,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
