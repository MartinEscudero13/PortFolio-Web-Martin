import { ExternalLink, PawPrint } from "lucide-react";
import Reveal from "./Reveal";

/*
 * ─────────────────────────────────────────────────────────────
 * SECCIÓN PROYECTOS
 * Para sumar un proyecto, agregá un objeto a PROJECTS con:
 * icon (lucide), img (en public/), alt, title, desc, tags, href.
 * ─────────────────────────────────────────────────────────────
 */
const PROJECTS = [
  {
    icon: PawPrint,
    img: `${import.meta.env.BASE_URL}proyecto-turinconpet-login-2.png`,
    alt: "Pantalla de acceso del sistema Tu Rincón Pet & +",
    title: "Tu Rincón Pet & +",
    subtitle: "Sistema de gestión para pet shop",
    status: "En funcionamiento",
    desc: "Sistema completo para un pet shop real: ventas, caja y turnos, inventario con alertas de stock, clientes con cuenta corriente, compras, presupuestos y reportes. Backend en FastAPI + SQLite y frontend en React, con backups automáticos y despliegue local.",
    tags: ["React", "FastAPI", "SQLite"],
    href: "https://turinconpet-demo.vercel.app",
    linkLabel: "Ver demo en vivo",
  },
];

export default function Projects() {
  return (
    <section id="proyectos" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-10 md:py-28">
        <Reveal>
          <p className="section-label">Proyectos</p>
          <h2 className="section-title mt-3">
            Soluciones <span className="text-gradient">en producción</span>
          </h2>
          <p className="section-headline">
            Software desarrollado e implementado para resolver necesidades reales de negocios.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <article className="card-lift group grid overflow-hidden rounded-2xl border border-line bg-card xl:grid-cols-[1.15fr_1fr]">
                <div className="relative overflow-hidden border-b border-line xl:border-b-0 xl:border-r">
                  <picture>
                    <source srcSet={p.img.replace(/\.(png|jpe?g)$/, ".webp")} type="image/webp" />
                    <img
                      src={p.img}
                      alt={p.alt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] xl:aspect-auto xl:h-full"
                    />
                  </picture>
                </div>
                <div className="flex flex-col p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-tag text-accent-deep">
                      <p.icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-tight text-ink">{p.title}</h3>
                      {p.subtitle && <p className="mt-0.5 text-[12.5px] font-medium text-muted">{p.subtitle}</p>}
                      {p.status && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] font-medium text-muted">
                          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#2e9e6a]" />
                          {p.status}
                        </p>
                      )}
                    </div>
                  </div>
                  <p className="mt-4 flex-1 text-[14px] leading-relaxed text-muted">{p.desc}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Tecnologías de ${p.title}`}>
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-full border border-line bg-tag px-3 py-1 text-[11.5px] font-medium text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={p.href}
                    target={p.href === "#" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group/link mt-6 inline-flex items-center justify-center gap-2 self-start rounded-full bg-ink px-6 py-3 text-[13.5px] font-medium text-bg transition-all duration-200 hover:-translate-y-0.5"
                  >
                    {p.linkLabel || "Ver proyecto"}
                    <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-5 text-[12.5px] text-muted">
            La demo usa datos de ejemplo y no contiene información real del negocio.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
