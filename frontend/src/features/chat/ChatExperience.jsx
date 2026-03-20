import { SurfaceCard } from "../../components/SurfaceCard";
import { ChatComposer } from "./components/ChatComposer";
import { ChatHeader } from "./components/ChatHeader";
import { MessageList } from "./components/MessageList";
import { SuggestedQuestions } from "./components/SuggestedQuestions";
import { useChatSession } from "./useChatSession";

export function ChatExperience() {
  const {
    messages,
    isBootstrapping,
    isAsking,
    error,
    submitQuestion,
    clearError,
  } = useChatSession();

  return (
    <div className="flex h-[calc(100dvh-130px)] w-full min-h-0 flex-col gap-5 overflow-hidden">
      <ChatHeader />

      <div className="grid min-h-0 flex-1 gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="flex min-h-0 flex-col gap-4 overflow-hidden">
          <MessageList
            messages={messages}
            isAsking={isAsking}
            isBootstrapping={isBootstrapping}
          />

          <ChatComposer onSubmit={submitQuestion} disabled={isAsking} />
        </div>

        <div className="flex min-h-0 flex-col gap-5 overflow-y-auto pr-1">
          {error ? (
            <SurfaceCard className="border-rose-400/30 bg-rose-400/10 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-rose-100">
                    No pudimos completar la consulta
                  </p>
                  <p className="mt-1 text-sm text-rose-100/85">{error}</p>
                </div>
                <button
                  type="button"
                  onClick={clearError}
                  className="rounded-full border border-rose-200/30 px-3 py-1 text-xs font-semibold text-rose-50"
                >
                  Cerrar
                </button>
              </div>
            </SurfaceCard>
          ) : null}

          <SurfaceCard className="p-5 sm:p-6">
            <SuggestedQuestions onSelect={submitQuestion} disabled={isAsking} />
          </SurfaceCard>

          <SurfaceCard className="p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              Alcance
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold text-white">
              Respuestas seguras y acotadas al contenido oficial
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
              <li>Horarios, ubicacion, especialidades y coberturas.</li>
              <li>Procedimientos generales para solicitar turnos.</li>
              <li>Preguntas frecuentes documentadas por la institucion.</li>
              <li>Derivacion a contacto oficial cuando falta evidencia suficiente.</li>
            </ul>
          </SurfaceCard>
        </div>
      </div>
    </div>
  );
}
