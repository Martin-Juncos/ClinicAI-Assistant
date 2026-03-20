export const APP_NAME = "ClinicAI Assistant";
export const DEFAULT_PORT = 4000;
export const EMBEDDING_DIMENSIONS = 1536;
export const MAX_CONTEXT_CHUNKS = 5;
export const MIN_RELEVANCE_SCORE = 0.38;
export const MAX_CHUNK_LENGTH = 900;
export const CHUNK_OVERLAP = 160;
export const SUPPORTED_UPLOAD_MIME_TYPES = new Set([
  "application/pdf",
  "text/plain",
]);
export const DOCUMENT_STATUS = {
  PROCESSING: "processing",
  READY: "ready",
  FAILED: "failed",
};
export const FALLBACK_RESPONSE =
  "No encontré información documental suficiente para responder esa consulta con seguridad. Te recomiendo comunicarte con la clínica por sus canales oficiales para confirmarlo.";
