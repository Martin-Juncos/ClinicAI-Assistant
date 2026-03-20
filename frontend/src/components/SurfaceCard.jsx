export function SurfaceCard({ className = "", children }) {
  return (
    <div
      className={[
        "rounded-3xl border border-white/10 bg-slate-900/75 shadow-[0_30px_80px_rgba(2,6,23,0.55)] backdrop-blur-xl",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}
