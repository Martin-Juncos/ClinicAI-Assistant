import path from "node:path";
import { fileURLToPath } from "node:url";

import dotenv from "dotenv";

import { DEFAULT_PORT } from "./constants.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendRoot = path.resolve(__dirname, "..", "..");

dotenv.config({
  path: path.resolve(backendRoot, ".env"),
});

const documentStoragePath = process.env.DOCUMENT_STORAGE_PATH
  ? path.resolve(backendRoot, process.env.DOCUMENT_STORAGE_PATH)
  : path.resolve(backendRoot, "storage", "documents");

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? DEFAULT_PORT),
  corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
  databaseUrl: process.env.DATABASE_URL ?? "",
  openAiApiKey: process.env.OPENAI_API_KEY ?? "",
  openAiChatModel: process.env.OPENAI_CHAT_MODEL ?? "gpt-4o-mini",
  openAiEmbeddingModel:
    process.env.OPENAI_EMBEDDING_MODEL ?? "text-embedding-3-small",
  documentStoragePath,
};

export function assertRequiredEnv(variableName, value) {
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${variableName}. Check backend/.env.example.`,
    );
  }
}
