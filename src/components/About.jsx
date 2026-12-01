import { MessagesSquare, Code2, ShieldCheck, Rocket } from "lucide-react";
import Reveal from "./Reveal";

const STEPS = [
  {
    icon: MessagesSquare,
    num: "01",
    title: "Escucho tu idea",
    desc: "Relevamos juntos objetivo, alcance y prioridades antes de escribir código.",
  },
  {
    icon: Code2,
    num: "02",
    title: "Diseño y desarrollo",
    desc: "Interfaces modernas y backend sólido, con avances visibles en cada etapa.",
  },
  {
    icon: ShieldCheck,
    num: "03",
    title: "Testing y calidad",
    desc: "Pruebo cada entrega como QA: casos, regresión y detalle antes de entregar.",
  },
  {
    icon: Rocket,
    num: "04",
    title: "Deploy y acompañamiento",
    desc: "Publicación, revisión final y soporte post-entrega para que todo siga andando.",
  },
];

export default function About() {
  return (
    <section id="sobremi" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-10 md:py-28">
        <Reveal>
          <p className="section-label">Quién soy</p>
          <h2 className="section-title mt-3">
            Construyo soluciones <span className="text-gradient">modernas y escalables</span>
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-10 max-w-[820px]">
          <div className="space-y-5 text-[15.5px] leading-[1.85] text-muted">
            <p>
              Soy <strong className="font-semibold text-ink">Desarrollador Full Stack</strong> apasionado por
              construir soluciones digitales <strong className="font-semibold text-ink">modernas</strong>,{" "}
              <strong className="font-semibold text-ink">escalables</strong> y centradas en el{" "}
              <strong className="font-semibold text-ink">usuario</strong>.
            </p>
            <p>
              Trabajo con un <strong className="font-semibold text-ink">stack moderno</strong> que
              cubre el ciclo completo: <strong className="font-semibold text-ink">interfaces dinámicas</strong>,{" "}
              <strong className="font-semibold text-ink">lógica de negocio sólida</strong> y{" "}
              <strong className="font-semibold text-ink">bases de datos relacionales</strong> bien
              modeladas, lo que me permite desarrollar tanto el{" "}
              <strong className="font-semibold text-ink">frontend</strong> como el{" "}
              <strong className="font-semibold text-ink">backend</strong> — cuidando la{" "}
              <strong className="font-semibold text-ink">calidad del software</strong> y aprovechando
              la <strong className="font-semibold text-ink">IA</strong> para desarrollar más rápido y mejor.
            </p>
            <p>
              Me enfoco en crear experiencias <strong className="font-semibold text-ink">limpias</strong>,{" "}
              <strong className="font-semibold text-ink">rápidas</strong>,{" "}
              <strong className="font-semibold text-ink">accesibles</strong> y{" "}
              <strong className="font-semibold text-ink">responsivas</strong>, cuidando cada detalle en
              términos de rendimiento, usabilidad y diseño visual.
            </p>
            <p>
              Mi enfoque combina <strong className="font-semibold text-ink">lógica</strong>,{" "}
              <strong className="font-semibold text-ink">creatividad</strong> y{" "}
              <strong className="font-semibold text-ink">buenas prácticas</strong> para entregar productos
              de alta calidad. Siempre estoy en busca de nuevos desafíos que me permitan seguir creciendo
              profesionalmente.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-16">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-label">Proceso</p>
              <h3 className="mt-2 font-display text-[clamp(1.45rem,2.4vw,1.9rem)] font-semibold tracking-tight text-ink">
                Cómo trabajo
              </h3>
            </div>
            <p className="max-w-md text-[13.5px] leading-relaxed text-muted">
              Un proceso claro de principio a fin, para que siempre sepas en qué punto está tu proyecto.
            </p>
          </div>
        </Reveal>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" role="list">
          {STEPS.map((s, i) => (
            <li key={s.num} className="h-full">
              <Reveal delay={i * 0.07} className="h-full">
                <div className="group card-lift h-full rounded-2xl border border-line bg-card p-6">
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-tag text-accent-deep">
                      <s.icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <span className="font-display text-2xl font-semibold text-line transition-colors duration-300 group-hover:text-accent/50">
                      {s.num}
                    </span>
                  </div>
                  <h4 className="mt-5 font-display text-[16.5px] font-semibold tracking-tight text-ink">
                    {s.title}
                  </h4>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{s.desc}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
