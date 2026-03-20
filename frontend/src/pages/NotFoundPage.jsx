import { Link } from "react-router-dom";

import { SurfaceCard } from "../components/SurfaceCard";

export function NotFoundPage() {
  return (
    <div className="flex w-full items-center justify-center py-16">
      <SurfaceCard className="w-full max-w-xl p-8 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-white">
          Esta vista no existe
        </h1>
        <p className="mt-3 text-sm text-slate-300">
          Volvé a la experiencia principal para continuar usando el asistente.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full border border-cyan-400/40 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:border-cyan-300 hover:bg-cyan-400/20"
        >
          Ir al asistente
        </Link>
      </SurfaceCard>
    </div>
  );
}
