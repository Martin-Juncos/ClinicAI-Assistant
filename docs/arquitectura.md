# Arquitectura

## Visión general

ClinicAI Assistant se implementa como monorepo fullstack con dos aplicaciones desacopladas:

- `frontend`: experiencia conversacional y flujo técnico mínimo de documentos.
- `backend`: API REST, pipeline documental, retrieval con `pgvector` y generación de respuestas con OpenAI.

## Capas backend

- `routes`: define contratos HTTP del MVP.
- `controllers`: parsea requests, delega a servicios y compone respuestas.
- `services`: concentra pipeline documental, retrieval y generación.
- `repositories`: encapsula SQL y mapeo de filas.
- `db`: pool PostgreSQL y migraciones.
- `prompts`: instrucciones del sistema y ensamblado de contexto.
- `middleware`: validación, manejo de errores y rutas inexistentes.

## Capas frontend

- `app`: layout, router y bootstrap.
- `pages`: vistas de alto nivel.
- `features/chat`: shell conversacional y estados asociados.
- `features/documents`: carga/listado técnico de documentos.
- `services`: consumo de API.
- `hooks`: comportamiento reutilizable, como scroll automático.

## Persistencia MVP

- `documents`
- `document_chunks`
- `chat_sessions`
- `chat_messages`

La base está diseñada para evolucionar a citas visibles, panel administrativo, auth y turnero operativo sin reescribir el flujo documental.
