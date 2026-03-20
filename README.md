# ClinicAI Assistant

ClinicAI Assistant es un asistente conversacional institucional para clínicas, pensado para responder consultas frecuentes con base exclusiva en documentación oficial. La aplicación combina una interfaz de chat moderna y responsive con un backend desacoplado que procesa documentos, genera embeddings, recupera contexto relevante y construye respuestas controladas con IA.

El objetivo del proyecto es ofrecer una base real de producto, preparada para evolucionar hacia un sistema más completo sin mezclar desde el inicio el chatbot documental con futuras funciones operativas como autenticación administrativa, gestión avanzada de documentos o reserva real de turnos.

## Qué hace la aplicación

- Permite conversar con un asistente institucional desde una UI moderna y mobile-first.
- Responde preguntas frecuentes sobre horarios, ubicación, especialidades, turnos, coberturas y documentación requerida.
- Carga documentos PDF o TXT desde una superficie técnica mínima.
- Extrae texto, limpia contenido, lo divide en chunks reutilizables y genera embeddings.
- Recupera fragmentos relevantes por similitud semántica.
- Genera respuestas con IA usando únicamente contexto documental.
- Guarda historial básico por sesión anónima.
- Devuelve fallback cuando no hay evidencia suficiente.

## Qué no hace en esta etapa

- No brinda diagnósticos ni consejos médicos personalizados.
- No opera un turnero real.
- No incluye pasarela de pagos.
- No tiene panel administrativo completo con autenticación.
- No debe inventar información fuera de la documentación cargada.

## Stack técnico

### Frontend

- React
- Vite
- JavaScript
- React Router
- Tailwind CSS

### Backend

- Node.js
- Express
- PostgreSQL
- OpenAI

### Persistencia y retrieval

- PostgreSQL como base principal
- `pgvector` como modo preferido para embeddings y búsqueda semántica
- fallback local a `JSONB` si `pgvector` no está disponible en el entorno

## Cómo está organizada la aplicación

```text
frontend/
  src/
    app/
    pages/
    components/
    features/
      chat/
      documents/
    services/
    hooks/
    utils/
    styles/

backend/
  src/
    config/
    routes/
    controllers/
    services/
    middleware/
    validations/
    models/
    repositories/
    prompts/
    utils/
    db/
  storage/
    documents/

docs/
  arquitectura.md
  flujo-rag.md
  decisiones-tecnicas.md
```

## Cómo funciona internamente

### 1. Ingesta documental

Desde la vista `/documents`, el usuario técnico puede subir un archivo PDF o TXT. El backend:

1. guarda el archivo localmente,
2. extrae el texto,
3. limpia espacios, saltos y caracteres problemáticos,
4. divide el texto en chunks,
5. genera embeddings para cada fragmento,
6. persiste documento y chunks en PostgreSQL.

### 2. Flujo RAG

Cuando un usuario hace una pregunta en el chat:

1. se genera un embedding de la consulta,
2. se buscan chunks relevantes,
3. se arma un prompt con instrucciones estrictas,
4. se llama al proveedor de IA,
5. se devuelve una respuesta basada en evidencia documental,
6. si no hay contexto suficiente, se responde con fallback institucional.

### 3. Historial por sesión

Cada navegador crea un `sessionId` anónimo y la API guarda mensajes del usuario y del asistente asociados a esa sesión. Esto permite recargar la página sin perder la conversación actual.

## Principios de seguridad y alcance

- El asistente responde solo con información documental disponible.
- La exactitud tiene prioridad sobre la creatividad.
- Si no hay evidencia suficiente, debe decirlo con claridad.
- No debe dar diagnósticos ni recomendaciones clínicas personalizadas.
- El chatbot documental debe mantenerse separado de futuras funciones operativas.

## Requisitos para ejecutarla

- Node.js 20 o superior
- PostgreSQL
- `OPENAI_API_KEY`
- Base de datos `clinicai_assistant`

## Variables de entorno

### Backend

Archivo: `backend/.env`

Variables mínimas:

```env
NODE_ENV=development
PORT=4000
CORS_ORIGIN=http://localhost:5173
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/clinicai_assistant
OPENAI_API_KEY=tu_api_key
OPENAI_CHAT_MODEL=gpt-4o-mini
OPENAI_EMBEDDING_MODEL=text-embedding-3-small
DOCUMENT_STORAGE_PATH=./storage/documents
```

### Frontend

Archivo: `frontend/.env`

```env
VITE_API_BASE_URL=http://localhost:4000/api
```

## Instalación

Desde la raíz del proyecto:

```bash
npm install
```

## Preparación de base de datos

1. Crear la base `clinicai_assistant`.
2. Configurar `backend/.env` con la conexión correcta.
3. Ejecutar migraciones:

```bash
npm run db:migrate --workspace backend
```

Si `pgvector` no está disponible en tu instalación local, el backend puede degradar a almacenamiento `JSONB` para no bloquear el MVP. Aun así, el modo recomendado para producción sigue siendo `pgvector`.

## Cómo levantar la aplicación

Desde la raíz:

```bash
npm run dev
```

Esto levanta:

- frontend en `http://localhost:5173`
- backend en `http://localhost:4000`

## Cómo probarla paso a paso

### 1. Cargar un documento de ejemplo

Abrí:

`http://localhost:5173/documents`

Y subí:

- `docs/ejemplo-documento-institucional.txt`

### 2. Verificar que se procesó

En la lista de documentos debería aparecer con:

- estado `ready`
- `chunkCount > 0`

### 3. Hacer preguntas en el chat

Abrí:

`http://localhost:5173`

Y probá consultas como:

- `¿Cuál es el horario de atención?`
- `¿Dónde está ubicada la clínica?`
- `¿Cómo solicito un turno?`

### 4. Validar fallback

Preguntá algo no documentado, por ejemplo:

- `¿Atienden domingos?`

La aplicación debería indicar que no encontró evidencia documental suficiente.

## Endpoints principales

- `GET /api/health`
- `POST /api/chat/ask`
- `GET /api/chat/sessions/:sessionId/messages`
- `GET /api/documents`
- `POST /api/documents/ingest`

## Scripts disponibles

Desde la raíz:

- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run test`
- `npm run db:migrate`

## Validación técnica

Al momento de cerrar cambios conviene validar:

```bash
npm run lint
npm run test
npm run build
```

Y si hubo cambios de base:

```bash
npm run db:migrate --workspace backend
```

## Documentación complementaria

- [docs/arquitectura.md](docs/arquitectura.md)
- [docs/flujo-rag.md](docs/flujo-rag.md)
- [docs/decisiones-tecnicas.md](docs/decisiones-tecnicas.md)
- [AGENTS.md](AGENTS.md)

## Estado del proyecto

Este repositorio ya contiene una base funcional de MVP con:

- interfaz conversacional moderna,
- ingesta documental,
- historial por sesión,
- pipeline RAG,
- backend modular,
- fallback seguro,
- documentación técnica para seguir iterando.

Los siguientes pasos naturales de evolución serían:

- mostrar fuentes o citas visibles en la UI,
- sumar streaming,
- agregar panel admin real con autenticación,
- separar chatbot documental y chatbot operativo,
- integrar un turnero real.

Hecho por el profesor Mercho con mucho 💖 y ☕
