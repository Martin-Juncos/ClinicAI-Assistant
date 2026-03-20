export function buildContextBlock(chunks) {
  return chunks
    .map(
      (chunk, index) =>
        `Fuente ${index + 1}
Documento: ${chunk.title}
Origen: ${chunk.sourceName}
Fragmento ${chunk.chunkIndex + 1}
Contenido:
${chunk.content}`,
    )
    .join("\n\n---\n\n");
}

export function buildAnswerInput(question, chunks) {
  return `
Consulta del usuario:
${question}

Contexto documental disponible:
${buildContextBlock(chunks)}

Indicaciones:
- Si la información es suficiente, respondé con precisión.
- Si la información es insuficiente, indicá explícitamente que no hay evidencia documental suficiente y sugerí contactar a la clínica.
`.trim();
}
