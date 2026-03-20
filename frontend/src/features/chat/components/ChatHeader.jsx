import { SurfaceCard } from "../../../components/SurfaceCard";

export function ChatHeader() {
  return (
    <SurfaceCard className="overflow-hidden">
      <div className="border-b border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.2),transparent_45%),radial-gradient(circle_at_top_right,rgba(139,92,246,0.22),transparent_35%)] px-5 py-5 sm:px-6">
        <div className="inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-cyan-200">
          Asistente documental
        </div>
        <h1 className="mt-4 max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
          Consultá información oficial de la clínica con una experiencia clara y segura.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
          ClinicAI Assistant responde solo con documentación institucional disponible.
          Si no hay evidencia suficiente, te lo va a decir sin improvisar.
        </p>
      </div>
    </SurfaceCard>
  );
}
