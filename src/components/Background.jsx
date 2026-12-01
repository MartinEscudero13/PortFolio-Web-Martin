/* Fondo editorial: crema base, halos muy suaves y retícula de puntos.
   Sin partículas ni canvas — sólo capas estáticas (coste GPU mínimo). */
export default function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-bg"
    >
      <div className="absolute -top-40 left-1/2 h-[560px] w-[min(900px,95vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(153,102,255,0.16),transparent)] blur-2xl" />
      <div className="absolute -right-40 top-[32%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(255,196,120,0.14),transparent)] blur-2xl" />
      <div className="absolute -left-40 bottom-[8%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(closest-side,rgba(153,102,255,0.10),transparent)] blur-2xl" />
      <div className="absolute inset-0 bg-dots opacity-80" />
    </div>
  );
}
