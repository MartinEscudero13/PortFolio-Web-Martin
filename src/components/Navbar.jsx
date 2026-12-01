import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobremi" },
  { label: "Tecnologías", href: "#tecnologias" },
  { label: "Certificación", href: "#certificacion" },
  // TODO: reactiva esta línea cuando publiques tus proyectos (y descomenta <Projects /> en App.jsx)
  // { label: "Proyectos", href: "#proyectos" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-line bg-bg/85 backdrop-blur-xl"
          : "border-b border-transparent bg-bg/50 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Navegación principal"
        className={`mx-auto flex max-w-[1200px] items-center justify-between px-5 transition-all duration-300 sm:px-10 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <a
          href="#inicio"
          className="group flex items-center gap-2.5"
          aria-label="Martín Escudero, inicio"
        >
          <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-line transition-colors duration-200 group-hover:border-accent">
            <img
              src={`${import.meta.env.BASE_URL}foto-perfil.webp`}
              alt=""
              width={36}
              height={36}
              loading="eager"
              className="h-full w-full object-cover object-[50%_18%]"
            />
          </span>
          <span className="font-display text-[19px] font-semibold tracking-tight text-ink">
            Martín <span className="font-normal text-muted">Escudero</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="link-underline text-[13.5px] font-medium text-muted transition-colors duration-200 hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#contacto"
            className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-[13.5px] font-medium text-bg transition-all duration-200 hover:-translate-y-px hover:shadow-[0_8px_22px_-8px_rgba(26,26,26,0.55)]"
          >
            Contactar
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-card text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Menú móvil */}
      <div
        className={`overflow-hidden bg-bg/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 md:hidden ${
          open ? "max-h-[560px] border-b border-line opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="space-y-1 px-5 pb-6 pt-1">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-tag"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-bg"
            >
              Contactar <ArrowUpRight className="h-4 w-4" />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
