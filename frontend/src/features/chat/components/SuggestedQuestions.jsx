import { suggestedQuestions } from "../constants";

export function SuggestedQuestions({ onSelect, disabled }) {
  return (
    <section aria-labelledby="suggested-questions-title" className="space-y-3">
      <div>
        <p
          id="suggested-questions-title"
          className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400"
        >
          Consultas sugeridas
        </p>
        <p className="mt-1 text-sm text-slate-300">
          Diseñadas para arrancar rápido con información institucional frecuente.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {suggestedQuestions.map((question) => (
          <button
            key={question}
            type="button"
            onClick={() => onSelect(question)}
            disabled={disabled}
            className="group rounded-3xl border border-white/10 bg-white/[0.04] px-4 py-4 text-left transition hover:border-cyan-400/40 hover:bg-cyan-400/8 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="text-sm font-semibold text-white transition group-hover:text-cyan-100">
              {question}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
