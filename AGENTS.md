# AGENTS.md - ClinicAI Assistant

## Propósito del proyecto

`ClinicAI Assistant` es un asistente conversacional institucional para clínica. Su objetivo es responder preguntas frecuentes con base exclusiva en documentación oficial y contenido institucional disponible.

El sistema no debe:

- inventar información no documentada,
- brindar diagnósticos ni consejos médicos personalizados,
- comportarse como asistente clínico,
- mezclar el chatbot documental con futuras funciones operativas de turnos.

Si una consulta excede el contenido disponible, la respuesta debe indicarlo claramente y derivar a los canales oficiales de la clínica.

## Stack real

- Frontend: React + Vite + JavaScript + React Router + Tailwind CSS
- Backend: Node.js + Express
- Base de datos: PostgreSQL + `pgvector`
- IA: OpenAI (`embeddings` + `responses`)
- Persistencia documental local para el MVP en `backend/storage/documents/`

## Estructura del repo

- `frontend/src/app/`: router, layout y bootstrap de la app
- `frontend/src/pages/`: pantallas principales
- `frontend/src/features/chat/`: experiencia conversacional
- `frontend/src/features/documents/`: carga técnica y listado de documentos
- `frontend/src/services/`: cliente API y adaptadores
- `backend/src/routes/`: definición de rutas HTTP
- `backend/src/controllers/`: orquestación request/response
- `backend/src/services/`: lógica de negocio, RAG e integración IA
- `backend/src/repositories/`: acceso SQL
- `backend/src/db/`: pool, migraciones y utilidades de base
- `backend/src/prompts/`: prompts centralizados
- `docs/`: documentación técnica viva

## Comandos de desarrollo

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run test`
- `npm run db:migrate`

## Convenciones y criterios de arquitectura

- Mantener separación estricta entre UI, lógica de negocio, acceso a datos y capa IA.
- El backend debe seguir arquitectura por capas: `routes -> controllers -> services -> repositories`.
- Toda validación HTTP debe vivir fuera de los controladores.
- Los prompts deben estar centralizados en `backend/src/prompts/`.
- El flujo RAG debe conservar etapas explícitas:
  1. upload/extracción
  2. limpieza
  3. chunking
  4. embeddings
  5. almacenamiento
  6. retrieval
  7. prompt assembly
  8. answer generation
- El frontend debe evitar componentes gigantes y priorizar módulos pequeños por feature.
- La UI debe seguir un estilo oscuro, profesional, futurista y mobile-first sin sacrificar legibilidad.

## Restricciones importantes

- No agregar pagos ni agenda real de turnos en esta etapa.
- No agregar roles complejos ni panel admin completo en el MVP.
- No ocultar fallos del proveedor IA con mocks engañosos.
- No responder preguntas médicas personalizadas.
- No mezclar la futura capa operativa de turnos con la lógica del chatbot documental.

## Cómo validar cambios antes de cerrar tareas

1. Ejecutar `npm run lint`.
2. Ejecutar `npm run test`.
3. Ejecutar `npm run build`.
4. Si hubo cambios de DB, ejecutar `npm run db:migrate` sobre una base con `pgvector`.
5. Validar manualmente:
   - chat con contexto documental disponible,
   - fallback sin contexto suficiente,
   - carga de PDF/TXT,
   - recuperación de historial por sesión,
   - experiencia responsive móvil y desktop.
