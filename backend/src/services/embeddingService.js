import OpenAI from "openai";

import { env } from "../config/env.js";
import { AppError } from "../utils/appError.js";

let client;

function getClient() {
  if (!env.openAiApiKey) {
    throw new AppError("OPENAI_API_KEY no está configurada.", 500, {
      code: "OPENAI_CONFIG_MISSING",
      expose: true,
    });
  }

  if (!client) {
    client = new OpenAI({
      apiKey: env.openAiApiKey,
    });
  }

  return client;
}

export async function generateEmbedding(input) {
  const activeClient = getClient();

  try {
    const response = await activeClient.embeddings.create({
      model: env.openAiEmbeddingModel,
      input,
    });

    return response.data[0].embedding;
  } catch (error) {
    throw new AppError("No se pudieron generar embeddings.", 502, {
      code: "EMBEDDING_PROVIDER_ERROR",
      details: error.message,
    });
  }
}
