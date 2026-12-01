import { m, useReducedMotion } from "framer-motion";
import { FileCode2, Palette, Braces, FileTerminal, Database, Server, Atom, Coffee, Table2, Wind } from "lucide-react";
import Reveal from "./Reveal";

const SKILLS = [
  { icon: FileCode2, label: "HTML5", level: "Avanzado", dots: 5, color: "#e44d26" },
  { icon: Palette, label: "CSS3", level: "Avanzado", dots: 5, color: "#4d7cff" },
  { icon: Wind, label: "Tailwind CSS", level: "Intermedio", dots: 3, color: "#0ea5e9" },
  { icon: Braces, label: "JavaScript", level: "Avanzado", dots: 5, color: "#b8860b" },
  { icon: FileTerminal, label: "Python", level: "Sólido", dots: 4, color: "#7c5cff" },
  { icon: Server, label: "PHP", level: "Sólido", dots: 4, color: "#6b7280" },
  { icon: Database, label: "MySQL", level: "Sólido", dots: 4, color: "#c97a00" },
  { icon: Atom, label: "React", level: "Intermedio", dots: 3, color: "#0891b2" },
  { icon: Coffee, label: "Java", level: "Sólido", dots: 4, color: "#d97706" },
  { icon: Table2, label: "PostgreSQL", level: "Intermedio", dots: 3, color: "#2563a8" },
];

const AREAS = [
  ["Frontend", "HTML5, CSS3, Tailwind CSS, JavaScript y React: interfaces limpias, rápidas, accesibles y responsivas."],
  ["Backend", "Python, PHP y Java con MySQL y PostgreSQL: lógica de negocio, APIs y persistencia sólida."],
  ["Flujo completo", "Diseño, desarrollo, despliegue y contacto directo durante todo el proyecto."],
];

export default function TechSection() {
  const reduce = useReducedMotion();

  return (
    <section id="tecnologias" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-10 md:py-28">
        <Reveal>
          <p className="section-label">Tecnologías</p>
          <h2 className="section-title mt-3">
            Mi stack <span className="text-gradient">tecnológico</span>
          </h2>
          <p className="section-headline">
            Del maquetado semántico al modelo de datos: domino todo el ciclo de una
            aplicación web moderna, con foco en código limpio y buenas prácticas.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* Panel de skills */}
          <Reveal>
            <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  Stack principal
                </p>
                <span className="rounded-full border border-line bg-tag px-2.5 py-1 text-[10.5px] font-medium text-muted">
                  Frontend + Backend
                </span>
              </div>

              <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {SKILLS.map((s) => (
                  <li key={s.label} aria-label={`Nivel de ${s.label}: ${s.level}`}>
                    <div className="flex items-center gap-2.5">
                      <s.icon className="h-4 w-4 shrink-0" style={{ color: s.color }} aria-hidden="true" />
                      <span className="text-[13.5px] font-medium text-ink">{s.label}</span>
                      <span
                        className="ml-auto whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold"
                        style={{ color: s.color, borderColor: `${s.color}44`, backgroundColor: `${s.color}12` }}
                      >
                        {s.level}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-1.5" aria-hidden="true">
                      {Array.from({ length: 5 }, (_, i) => (
                        <m.span
                          key={i}
                          initial={reduce ? false : { opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: i * 0.06 }}
                          className={`h-1.5 w-1.5 rounded-full ${i < s.dots ? "" : "bg-line"}`}
                          style={i < s.dots ? { backgroundColor: s.color } : undefined}
                        />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-line pt-4 text-[12px] text-muted">
                Siempre aprendiendo · nuevos desafíos
              </p>
            </div>
          </Reveal>

          {/* Áreas */}
          <div className="flex flex-col justify-center gap-4">
            {AREAS.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.07}>
                <div className="card-lift flex gap-4 rounded-2xl border border-line bg-card p-5 sm:p-6">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-ink font-display text-[12.5px] font-semibold text-bg">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-[17px] font-semibold tracking-tight text-ink">{t}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
