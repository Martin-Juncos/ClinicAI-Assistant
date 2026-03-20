import { NavLink, Outlet } from "react-router-dom";

import { BrandMark } from "../components/BrandMark";

const navigationItems = [
  {
    to: "/",
    label: "Asistente",
  },
  {
    to: "/documents",
    label: "Documentos",
  },
];

function getNavClassName({ isActive }) {
  return [
    "rounded-full border px-4 py-2 text-sm font-semibold transition",
    isActive
      ? "border-cyan-400/70 bg-cyan-400/10 text-cyan-100 shadow-[0_0_30px_rgba(34,211,238,0.18)]"
      : "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/30 hover:text-white",
  ].join(" ");
}

export function AppLayout() {
  return (
    <div className="min-h-screen text-slate-100">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandMark />
            <div>
              <p className="font-display text-base font-bold tracking-wide text-white">
                ClinicAI Assistant
              </p>
              <p className="text-xs text-slate-400">
                Asistente institucional basado en evidencia documental
              </p>
            </div>
          </div>

          <nav className="flex items-center gap-2" aria-label="Navegación principal">
            {navigationItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={getNavClassName}>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto flex min-h-[calc(100vh-81px)] max-w-6xl px-4 py-6 sm:px-6">
        <Outlet />
      </main>
    </div>
  );
}
