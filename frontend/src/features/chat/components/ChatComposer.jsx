import { useState } from "react";

export function ChatComposer({ onSubmit, disabled }) {
  const [value, setValue] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!value.trim()) {
      return;
    }

    onSubmit(value);
    setValue("");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2" aria-label="Enviar consulta">
      <label htmlFor="chat-question" className="sr-only">
        Escribi tu consulta
      </label>

      <div className="rounded-[28px] border border-white/10 bg-slate-950/90 p-2 shadow-[0_25px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <input
            id="chat-question"
            name="question"
            type="text"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Pregunta por horarios, especialidades, coberturas o contacto..."
            disabled={disabled}
            className="h-12 w-full rounded-full border border-white/8 bg-white/[0.03] px-4 text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />

          <button
            type="submit"
            disabled={disabled || !value.trim()}
            className="inline-flex h-12 shrink-0 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-400/12 px-5 text-sm font-semibold text-cyan-50 transition hover:border-cyan-300 hover:bg-cyan-400/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {disabled ? "Consultando..." : "Enviar"}
          </button>
        </div>
      </div>

      <p className="px-2 text-xs text-slate-400">
        Priorizamos exactitud documental. Si no hay evidencia suficiente, te lo vamos a indicar.
      </p>
    </form>
  );
}
