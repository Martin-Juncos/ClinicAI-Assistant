import {
  FALLBACK_RESPONSE,
  MAX_CONTEXT_CHUNKS,
  MIN_RELEVANCE_SCORE,
} from "../config/constants.js";
import {
  createMessage,
  listMessagesBySession,
  upsertSession,
} from "../repositories/chatRepository.js";
import { findRelevantChunks } from "../repositories/retrievalRepository.js";
import { getSmallTalkReply } from "../utils/conversationIntents.js";
import { generateEmbedding } from "./embeddingService.js";
import { generateAnswer } from "./responseGenerationService.js";

function mapSources(chunks) {
  return chunks.map((chunk) => ({
    documentId: chunk.documentId,
    title: chunk.title,
    sourceName: chunk.sourceName,
    chunkIndex: chunk.chunkIndex,
    similarity: Number(chunk.similarity.toFixed(3)),
  }));
}

export async function askQuestion({ sessionId, question, clientContext = {} }) {
  await upsertSession(sessionId, clientContext);
  await createMessage({
    sessionId,
    role: "user",
    content: question,
  });

  const smallTalkReply = getSmallTalkReply(question);

  if (smallTalkReply) {
    await createMessage({
      sessionId,
      role: "assistant",
      content: smallTalkReply,
      fallbackUsed: false,
      sources: [],
    });

    return {
      sessionId,
      answer: smallTalkReply,
      fallbackUsed: false,
      sources: [],
    };
  }

  const embedding = await generateEmbedding(question);
  const retrievedChunks = await findRelevantChunks(embedding, {
    limit: MAX_CONTEXT_CHUNKS,
  });

  const relevantChunks = retrievedChunks.filter(
    (chunk) => chunk.similarity >= MIN_RELEVANCE_SCORE,
  );

  if (!relevantChunks.length) {
    const assistantMessage = await createMessage({
      sessionId,
      role: "assistant",
      content: FALLBACK_RESPONSE,
      fallbackUsed: true,
      sources: [],
    });

    return {
      sessionId,
      answer: assistantMessage.content,
      fallbackUsed: true,
      sources: assistantMessage.sources,
    };
  }

  const answer = await generateAnswer({
    question,
    chunks: relevantChunks,
  });

  const sources = mapSources(relevantChunks);

  await createMessage({
    sessionId,
    role: "assistant",
    content: answer,
    fallbackUsed: false,
    sources,
  });

  return {
    sessionId,
    answer,
    fallbackUsed: false,
    sources,
  };
}

export async function getSessionMessages(sessionId) {
  const messages = await listMessagesBySession(sessionId);

  return {
    sessionId,
    messages,
  };
}
