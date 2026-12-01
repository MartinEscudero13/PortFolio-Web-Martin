import { ClipboardCheck, Bug, FileWarning, RefreshCw, BadgeCheck, ExternalLink, Award } from "lucide-react";
import Reveal from "./Reveal";

const QA_TOPICS = [
  {
    icon: ClipboardCheck,
    title: "Casos de prueba",
    desc: "Diseño y ejecución de casos de prueba funcionales, matrices y cobertura por escenarios.",
  },
  {
    icon: Bug,
    title: "Testing funcional y regresión",
    desc: "Pruebas de humo, funcionales y de regresión para detectar fallos antes de producción.",
  },
  {
    icon: FileWarning,
    title: "Reporte de defectos",
    desc: "Documentación clara de bugs con severidad, prioridad, pasos y evidencia para su seguimiento.",
  },
  {
    icon: RefreshCw,
    title: "QA en equipos ágiles",
    desc: "Calidad integrada al ciclo de desarrollo, colaborando codo a codo con desarrolladores.",
  },
];

export default function Certification() {
  return (
    <section id="certificacion" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-10 md:py-28">
        <Reveal>
          <p className="section-label">Formación complementaria</p>
          <h2 className="section-title mt-3">
            Testing de Software <span className="text-gradient">y QA</span>
          </h2>
          <p className="section-headline">
            Certificación de 60 horas que complementa mi perfil Full Stack con una mirada de calidad
            en todo el ciclo de desarrollo.
          </p>
        </Reveal>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          {/* Certificado */}
          <Reveal>
            <div className="space-y-4">
              <figure className="group overflow-hidden rounded-2xl border border-line bg-card p-2 transition-colors duration-300 hover:border-accent">
                <picture>
                  <source srcSet={`${import.meta.env.BASE_URL}certificado-qa.webp`} type="image/webp" />
                  <img
                    src={`${import.meta.env.BASE_URL}certificado-qa.jpg`}
                    alt="Certificado del curso Testing de Software y QA de QARMY a nombre de Martín Escudero"
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-xl object-cover"
                  />
                </picture>
              </figure>

              <div className="flex items-center gap-3 rounded-2xl border border-line bg-card p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-deep">
                  <Award className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="font-display text-[15px] font-semibold text-ink">60 hs · Online</p>
                  <p className="text-[12px] text-muted">Septiembre 2026</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Detalle */}
          <div>
            <Reveal>
              <div className="rounded-2xl border border-line bg-card p-6 sm:p-8">
                <p className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-500/8 px-3.5 py-1.5 text-[12px] font-medium text-emerald-700">
                  <BadgeCheck className="h-4 w-4" />
                  Certificado Nº CER-QB7-0178
                </p>
                <h3 className="mt-4 font-display text-[clamp(1.4rem,2.4vw,1.75rem)] font-semibold tracking-tight text-ink">
                  Testing de Software y QA — QARMY
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                  Formación intensiva en aseguramiento de calidad: del diseño de casos de prueba
                  al reporte profesional de defectos, con práctica en flujos reales de trabajo.
                  Instructor: Danilo Vezzoni.
                </p>
                <a
                  href="https://certificados.qarmy.ar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13.5px] font-medium text-bg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-12px_rgba(26,26,26,0.6)]"
                >
                  Validar certificado
                  <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>

            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {QA_TOPICS.map((t, i) => (
                <li key={t.title} className="h-full">
                  <Reveal delay={i * 0.06} className="h-full">
                    <div className="group card-lift h-full rounded-2xl border border-line bg-card p-5">
                      <span className="inline-grid h-10 w-10 place-items-center rounded-xl border border-line bg-tag text-accent-deep transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
                        <t.icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <h4 className="mt-3 font-display text-[15px] font-semibold tracking-tight text-ink">
                        {t.title}
                      </h4>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{t.desc}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
