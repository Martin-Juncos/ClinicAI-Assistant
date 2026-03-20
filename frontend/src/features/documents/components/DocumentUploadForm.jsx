import { useState } from "react";

export function DocumentUploadForm({ onSubmit, isSubmitting }) {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();

    if (!file) {
      return;
    }

    onSubmit({ file, title });
    setTitle("");
    setFile(null);
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="document-title" className="mb-2 block text-sm font-medium text-slate-200">
          Título visible
        </label>
        <input
          id="document-title"
          name="title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Ej. Horarios de atención 2026"
          className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500"
        />
      </div>

      <div>
        <label htmlFor="document-file" className="mb-2 block text-sm font-medium text-slate-200">
          Archivo PDF o TXT
        </label>
        <input
          id="document-file"
          name="file"
          type="file"
          accept=".pdf,.txt,text/plain,application/pdf"
          onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          className="block w-full rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-4 py-4 text-sm text-slate-300 file:mr-4 file:rounded-full file:border-0 file:bg-cyan-400/15 file:px-4 file:py-2 file:font-semibold file:text-cyan-100"
          required
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting || !file}
        className="inline-flex rounded-full border border-cyan-400/40 bg-cyan-400/12 px-5 py-3 text-sm font-semibold text-cyan-50 transition hover:border-cyan-300 hover:bg-cyan-400/20 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Procesando documento..." : "Cargar y procesar"}
      </button>
    </form>
  );
}
