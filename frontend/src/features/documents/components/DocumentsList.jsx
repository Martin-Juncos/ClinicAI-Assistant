import { formatMessageTime } from "../../../utils/formatDate";

function statusLabel(status) {
  if (status === "ready") {
    return "Listo";
  }

  if (status === "failed") {
    return "Falló";
  }

  return "Procesando";
}

function statusClassName(status) {
  if (status === "ready") {
    return "border-emerald-400/30 bg-emerald-400/10 text-emerald-200";
  }

  if (status === "failed") {
    return "border-rose-400/30 bg-rose-400/10 text-rose-200";
  }

  return "border-amber-400/30 bg-amber-400/10 text-amber-200";
}

export function DocumentsList({ documents, isLoading }) {
  if (isLoading) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-6 text-sm text-slate-300">
        Cargando documentos...
      </div>
    );
  }

  if (!documents.length) {
    return (
      <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.03] px-4 py-6 text-sm text-slate-300">
        Todavía no hay documentos indexados en esta instancia.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {documents.map((document) => (
        <article
          key={document.id}
          className="rounded-3xl border border-white/10 bg-white/[0.03] px-4 py-4"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-base font-semibold text-white">{document.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{document.sourceName}</p>
            </div>
            <span
              className={[
                "inline-flex rounded-full border px-3 py-1 text-xs font-semibold",
                statusClassName(document.status),
              ].join(" ")}
            >
              {statusLabel(document.status)}
            </span>
          </div>

          <div className="mt-4 grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
            <p>
              <span className="block text-xs uppercase tracking-[0.2em] text-slate-500">
                Chunks
              </span>
              {document.chunkCount}
            </p>
            <p>
              <span className="block text-xs uppercase tracking-[0.2em] text-slate-500">
                Tipo
              </span>
              {document.mimeType}
            </p>
            <p>
              <span className="block text-xs uppercase tracking-[0.2em] text-slate-500">
                Creado
              </span>
              {formatMessageTime(document.createdAt)}
            </p>
          </div>

          {document.ingestionError ? (
            <p className="mt-4 text-sm text-rose-200">{document.ingestionError}</p>
          ) : null}
        </article>
      ))}
    </div>
  );
}
