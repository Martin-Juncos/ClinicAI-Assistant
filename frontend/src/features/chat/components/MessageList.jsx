import { SurfaceCard } from "../../../components/SurfaceCard";
import { useAutoScroll } from "../../../hooks/useAutoScroll";
import { MessageBubble } from "./MessageBubble";

function TypingState() {
  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300"
      aria-live="polite"
    >
      <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
      <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-200 [animation-delay:120ms]" />
      <span className="h-2 w-2 animate-pulse rounded-full bg-violet-300 [animation-delay:240ms]" />
      Buscando informacion...
    </div>
  );
}

export function MessageList({ messages, isAsking, isBootstrapping }) {
  const scrollAnchorRef = useAutoScroll(`${messages.length}-${isAsking}`);

  return (
    <SurfaceCard className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
        <div>
          <p className="text-sm font-semibold text-white">Conversacion actual</p>
          <p className="text-xs text-slate-400">
            Historial basico persistido por sesion anonima.
          </p>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-5 sm:px-6">
        {isBootstrapping ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-300">
            Cargando historial de la sesion...
          </div>
        ) : null}

        {!isBootstrapping && messages.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.03] px-5 py-8 text-sm leading-6 text-slate-300">
            Todavia no hay mensajes en esta sesion. Elige una sugerencia o escribe tu consulta para empezar.
          </div>
        ) : null}

        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isAsking ? <TypingState /> : null}
        <div ref={scrollAnchorRef} />
      </div>
    </SurfaceCard>
  );
}
