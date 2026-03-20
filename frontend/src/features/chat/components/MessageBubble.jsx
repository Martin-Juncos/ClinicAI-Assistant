import { formatMessageTime } from "../../../utils/formatDate";

function wrapperClassName(role) {
  return role === "user" ? "items-end" : "items-start";
}

function bubbleClassName(role) {
  return role === "user"
    ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-50"
    : "border-white/10 bg-slate-900/90 text-slate-100";
}

export function MessageBubble({ message }) {
  const isAssistant = message.role === "assistant";

  return (
    <article className={`flex w-full flex-col ${wrapperClassName(message.role)}`}>
      <div
        className={[
          "max-w-[88%] rounded-3xl border px-4 py-3 shadow-[0_18px_50px_rgba(2,6,23,0.28)] sm:max-w-[78%]",
          bubbleClassName(message.role),
        ].join(" ")}
      >
        <div className="mb-2 flex items-center justify-between gap-4">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
            {isAssistant ? "ClinicAI" : "Vos"}
          </span>
          <span className="text-xs text-slate-500">
            {formatMessageTime(message.createdAt)}
          </span>
        </div>

        <p className="whitespace-pre-wrap text-sm leading-6 sm:text-[15px]">
          {message.content}
        </p>

        {isAssistant && message.fallbackUsed ? (
          <p className="mt-3 text-xs text-amber-300">
            Respuesta de resguardo por falta de evidencia documental suficiente.
          </p>
        ) : null}
      </div>
    </article>
  );
}
