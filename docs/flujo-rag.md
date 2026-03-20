# Flujo RAG

## Pipeline documental

1. **Upload / extracción**
   - El backend recibe `PDF` o `TXT`.
   - Guarda el archivo en `backend/storage/documents/`.
   - Extrae texto plano.

2. **Limpieza**
   - Normaliza espacios, saltos y caracteres no imprimibles.

3. **Chunking**
   - Divide el contenido en fragmentos solapados y trazables.

4. **Embeddings**
   - Genera embeddings con OpenAI.

5. **Almacenamiento**
   - Persiste documento y fragmentos en PostgreSQL + `pgvector`.

## Flujo de respuesta

6. **Retrieval**
   - Embebe la pregunta del usuario.
   - Busca chunks similares por distancia semántica.

7. **Prompt assembly**
   - Construye un prompt con guardrails, contexto documental y consulta.

8. **Answer generation**
   - Solicita respuesta al proveedor IA.
   - Si no hay evidencia suficiente, retorna fallback institucional.

## Guardrails

- Responder únicamente con evidencia documental.
- No diagnosticar ni aconsejar clínicamente.
- Reconocer límites de información.
- Derivar a canales oficiales cuando falte evidencia o la consulta exceda el alcance.
