export function BrandMark() {
  return (
    <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-cyan-400/40 bg-slate-900/90 shadow-[0_0_40px_rgba(34,211,238,0.18)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#38bdf8_0%,transparent_55%)] opacity-80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,#8b5cf6_0%,transparent_60%)] opacity-60" />
      <span className="relative font-display text-lg font-bold tracking-wide text-white">
        C
      </span>
    </div>
  );
}
