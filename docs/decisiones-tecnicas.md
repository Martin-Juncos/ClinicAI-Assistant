# Decisiones técnicas

## PostgreSQL + pgvector

Se eligió PostgreSQL por consistencia transaccional y porque permite combinar datos operativos futuros con búsqueda vectorial en una sola base.

En desarrollo local, si la extensión `vector` no está disponible para la conexión efectiva del backend, la persistencia puede degradar a `JSONB` para embeddings y similitud calculada en aplicación. La intención sigue siendo usar `pgvector` como modo preferido.

## OpenAI desacoplado por configuración

Los modelos de embeddings y generación quedan parametrizados por variables de entorno para evitar acoplar costos, versiones o proveedor en código rígido.

## Ingesta mínima sin panel admin completo

El MVP incorpora una superficie técnica mínima para cargar documentos sin abrir todavía un módulo administrativo completo con auth.

## Historial por sesión anónima

Se persiste por `sessionId` anónimo para conservar continuidad sin introducir cuentas de usuario ni roles avanzados prematuramente.

## Frontend orientado a chat

La interfaz prioriza una experiencia mobile-first con:

- header institucional,
- sugerencias iniciales,
- mensajes diferenciados,
- input fijo,
- estados de carga y error,
- espacio de crecimiento para fuentes e historial lateral.
