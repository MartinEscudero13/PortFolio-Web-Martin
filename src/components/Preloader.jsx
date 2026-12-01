import { useEffect, useState } from "react";
import { m, useReducedMotion } from "framer-motion";

const LINES = [
  "inicializando núcleo…",
  "cargando módulos [portfolio · stack · contacto]…",
  "renderizando interfaz…",
  "acceso concedido",
];

/* Arranque breve y sobrio, alineado con el estilo editorial */
export default function Preloader() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(reduce ? LINES.length : 0);
  const progress = Math.round((visible / LINES.length) * 100);
  const current = LINES[Math.min(visible, LINES.length) - 1] ?? "iniciando…";

  useEffect(() => {
    if (reduce) return;
    if (visible >= LINES.length) return;
    const t = setTimeout(() => setVisible((v) => v + 1), visible === 0 ? 220 : 380);
    return () => clearTimeout(t);
  }, [visible, reduce]);

  return (
    <m.div
      className="fixed inset-0 z-[100] grid place-items-center bg-bg px-6"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      role="status"
      aria-label="Cargando sitio"
    >
      <div className="w-full max-w-sm">
        <div className="flex items-baseline justify-center gap-2 font-display text-[26px] font-semibold tracking-tight text-ink">
          Martín
          <span className="font-normal text-muted">Escudero</span>
        </div>

        <div className="mt-8 h-px w-full overflow-hidden bg-line">
          <div
            className="h-full bg-accent transition-[width] duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between gap-4 text-[10.5px] uppercase tracking-[0.16em] text-muted">
          <span className="truncate normal-case tracking-normal" aria-hidden="true">
            {current}
          </span>
          <span className="shrink-0">{progress}%</span>
        </div>
      </div>
    </m.div>
  );
}
