import { CHUNK_OVERLAP, MAX_CHUNK_LENGTH } from "../config/constants.js";

function estimateTokens(text) {
  return Math.ceil(text.length / 4);
}

export function splitIntoChunks(text, options = {}) {
  const maxChunkLength = options.maxChunkLength ?? MAX_CHUNK_LENGTH;
  const overlap = options.overlap ?? CHUNK_OVERLAP;

  if (!text?.trim()) {
    return [];
  }

  const paragraphs = text
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  const chunks = [];
  let cursor = 0;
  let chunkIndex = 0;

  while (cursor < paragraphs.length) {
    let current = paragraphs[cursor];
    let nextCursor = cursor + 1;

    while (
      nextCursor < paragraphs.length &&
      `${current}\n\n${paragraphs[nextCursor]}`.length <= maxChunkLength
    ) {
      current = `${current}\n\n${paragraphs[nextCursor]}`;
      nextCursor += 1;
    }

    if (current.length > maxChunkLength) {
      let textCursor = 0;
      while (textCursor < current.length) {
        const slice = current.slice(textCursor, textCursor + maxChunkLength);
        chunks.push({
          chunkIndex,
          content: slice.trim(),
          tokenEstimate: estimateTokens(slice),
        });
        chunkIndex += 1;
        textCursor += Math.max(maxChunkLength - overlap, 1);
      }
    } else {
      chunks.push({
        chunkIndex,
        content: current.trim(),
        tokenEstimate: estimateTokens(current),
      });
      chunkIndex += 1;
    }

    cursor = nextCursor;
  }

  return chunks;
}
