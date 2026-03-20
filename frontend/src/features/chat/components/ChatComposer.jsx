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
    <form onSubmit={handleSubmit} className="space-y-3" aria-label="Enviar consulta">
      <label htmlFor="chat-question" className="sr-only">
        Escribí tu consulta
      </label>
      <div className="rounded-[28px] border border-white/10 bg-slate-950/85 p-3 shadow-[0_25px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl">
        <textarea
          id="chat-question"
          name="question"
          rows={3}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Preguntá por horarios, especialidades, coberturas, estudios o canales de contacto..."
          disabled={disabled}
          className="min-h-28 w-full resize-none border-0 bg-transparent px-2 py-2 text-sm leading-6 text-white placeholder:text-slate-500 focus:outline-none"
        />

        <div className="mt-3 flex flex-col gap-3 border-t border-white/10 pt-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400">
            Priorizamos exactitud documental. Si no hay evidencia suficiente, te lo
            vamos a indicar.
          </p>
          <button
            type="submit"
            disabled={disabled || !value.trim()}
            className="inline-flex items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-400/12 px-5 py-3 text-sm font-semibold text-cyan-50 transition hover:border-cyan-300 hover:bg-cyan-400/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {disabled ? "Consultando..." : "Enviar consulta"}
          </button>
        </div>
      </div>
    </form>
  );
}
