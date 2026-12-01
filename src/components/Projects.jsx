import { ExternalLink, ShoppingCart, Building2 } from "lucide-react";
import Reveal from "./Reveal";

/*
 * ─────────────────────────────────────────────────────────────
 * SECCIÓN PROYECTOS — actualmente DESACTIVADA
 * Para activarla:
 *   1. Descomenta <Projects /> en src/App.jsx
 *   2. Descomenta el link "Proyectos" en src/components/Navbar.jsx
 *   3. Reemplaza cada href "#" con la URL real de tu repositorio
 * ─────────────────────────────────────────────────────────────
 */
const PROJECTS = [
  {
    icon: ShoppingCart,
    img: `${import.meta.env.BASE_URL}proyecto-instrumentos.png`,
    alt: "Captura del Ecommerce de Instrumentos",
    title: "Ecommerce de Instrumentos",
    desc: "Sitio web de ventas desarrollado con JavaScript, PHP y MySQL. Permite agregar productos al carrito, realizar compras y gestionar usuarios.",
    tags: ["JavaScript", "PHP", "MySQL"],
    // TODO: pega aquí la URL real de tu repositorio, ej: https://github.com/mart escudero/ecommerce-instrumentos
    href: "#",
  },
  {
    icon: Building2,
    img: `${import.meta.env.BASE_URL}proyecto-geriatrico.png`,
    alt: "Captura de la página web del Geriátrico",
    title: "Página Web Geriátrico",
    desc: "Sitio institucional para una residencia de adultos mayores. Incluye diseño responsive, efectos con JavaScript y formularios de contacto funcionales.",
    tags: ["HTML", "CSS", "JavaScript"],
    // TODO: pega aquí la URL real de tu repositorio, ej: https://github.com/mart escudero/geriatrico
    href: "#",
  },
];

export default function Projects() {
  return (
    <section id="proyectos" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-10 md:py-28">
        <Reveal>
          <p className="section-label">Proyectos</p>
          <h2 className="section-title mt-3">
            Trabajo <span className="text-gradient">seleccionado</span>
          </h2>
          <p className="section-headline">
            Una muestra de lo que construyo: aplicaciones completas, del frontend a la base de datos.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <article className="card-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card">
                <div className="relative overflow-hidden border-b border-line">
                  <picture>
                    <source srcSet={p.img.replace(/\.(png|jpe?g)$/, ".webp")} type="image/webp" />
                    <img
                      src={p.img}
                      alt={p.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-56 w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] sm:h-64"
                    />
                  </picture>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-tag text-accent-deep">
                      <p.icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-ink">{p.title}</h3>
                  </div>
                  <p className="mt-3 flex-1 text-[14px] leading-relaxed text-muted">{p.desc}</p>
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
                    className="group/link mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-[13.5px] font-medium text-bg transition-all duration-200 hover:-translate-y-0.5"
                  >
                    Ver proyecto
                    <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
