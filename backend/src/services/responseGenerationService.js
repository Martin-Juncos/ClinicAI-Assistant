import OpenAI from "openai";

import { env } from "../config/env.js";
import { buildAnswerInput } from "../prompts/promptAssembler.js";
import { clinicAssistantSystemPrompt } from "../prompts/systemPrompt.js";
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

export async function generateAnswer({ question, chunks }) {
  try {
    const response = await getClient().responses.create({
      model: env.openAiChatModel,
      instructions: clinicAssistantSystemPrompt,
      input: buildAnswerInput(question, chunks),
    });

    const answer = response.output_text?.trim();

    if (!answer) {
      throw new AppError("El proveedor IA no devolvió contenido.", 502, {
        code: "EMPTY_AI_RESPONSE",
      });
    }

    return answer;
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError("No se pudo generar la respuesta del asistente.", 502, {
      code: "ANSWER_GENERATION_FAILED",
      details: error.message,
    });
  }
}
