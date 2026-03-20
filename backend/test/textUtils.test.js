import assert from "node:assert/strict";
import test from "node:test";

import { buildAnswerInput } from "../src/prompts/promptAssembler.js";
import { cleanExtractedText } from "../src/utils/textCleaner.js";
import { splitIntoChunks } from "../src/utils/textChunker.js";

test("cleanExtractedText normalizes spacing", () => {
  const cleaned = cleanExtractedText(" Hola \t mundo\r\n\r\n\r\nPrueba ");
  assert.equal(cleaned, "Hola mundo\n\nPrueba");
});

test("splitIntoChunks returns reusable chunks", () => {
  const source = Array.from({ length: 8 }, (_, index) => `Parrafo ${index + 1}`).join(
    "\n\n",
  );
  const chunks = splitIntoChunks(source, {
    maxChunkLength: 24,
    overlap: 4,
  });

  assert.ok(chunks.length >= 3);
  assert.equal(chunks[0].chunkIndex, 0);
  assert.ok(chunks.every((chunk) => chunk.content.length > 0));
});

test("buildAnswerInput includes context and user question", () => {
  const prompt = buildAnswerInput("¿Cuál es el horario?", [
    {
      title: "Horarios",
      sourceName: "horarios.txt",
      chunkIndex: 0,
      content: "Atendemos de lunes a viernes de 8 a 20 hs.",
    },
  ]);

  assert.match(prompt, /¿Cuál es el horario\?/);
  assert.match(prompt, /Atendemos de lunes a viernes/);
});
