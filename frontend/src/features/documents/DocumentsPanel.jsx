import { useEffect, useState } from "react";

import { SurfaceCard } from "../../components/SurfaceCard";
import { getDocuments, ingestDocument } from "../../services/documentService";
import { DocumentsList } from "./components/DocumentsList";
import { DocumentUploadForm } from "./components/DocumentUploadForm";

export function DocumentsPanel() {
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadDocuments() {
    try {
      setIsLoading(true);
      const payload = await getDocuments();
      setDocuments(payload.documents ?? []);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadDocuments();
  }, []);

  async function handleUpload(values) {
    try {
      setError("");
      setMessage("");
      setIsSubmitting(true);
      await ingestDocument(values);
      setMessage("Documento procesado correctamente.");
      await loadDocuments();
    } catch (uploadError) {
      setError(uploadError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid w-full gap-5 lg:grid-cols-[0.95fr_1.05fr]">
      <SurfaceCard className="h-fit p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
          Ingesta técnica
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-white">
          Carga mínima de documentos para el MVP
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          Esta superficie permite cargar PDFs o TXT institucionales, procesarlos en
          chunks y dejarlos listos para retrieval semántico.
        </p>

        <div className="mt-6">
          <DocumentUploadForm onSubmit={handleUpload} isSubmitting={isSubmitting} />
        </div>

        {message ? (
          <div className="mt-4 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">
            {message}
          </div>
        ) : null}

        {error ? (
          <div className="mt-4 rounded-2xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">
            {error}
          </div>
        ) : null}
      </SurfaceCard>

      <SurfaceCard className="p-5 sm:p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              Estado documental
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              Documentos indexados
            </h2>
          </div>
          <button
            type="button"
            onClick={loadDocuments}
            className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/30 hover:text-white"
          >
            Actualizar
          </button>
        </div>

        <DocumentsList documents={documents} isLoading={isLoading} />
      </SurfaceCard>
    </div>
  );
}
