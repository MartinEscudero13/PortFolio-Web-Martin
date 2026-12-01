import { MessageCircle, Mail } from "lucide-react";
import { LinkedinIcon } from "./icons";

const SOCIALS = [
  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/5492613907099" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://www.linkedin.com/in/martin-escudero-466586303" },
  { icon: Mail, label: "Email", href: "mailto:MartinDeveloperWeb@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 sm:px-10 md:grid-cols-[1.3fr_2fr]">
        <div>
          <a href="#inicio" className="group inline-flex items-center gap-2.5" aria-label="Martín Escudero, inicio">
            <span className="h-9 w-9 overflow-hidden rounded-full border border-line transition-colors duration-200 group-hover:border-accent">
              <img
                src={`${import.meta.env.BASE_URL}foto-perfil.webp`}
                alt=""
                width={36}
                height={36}
                loading="lazy"
                className="h-full w-full object-cover object-[50%_18%]"
              />
            </span>
            <span className="font-display text-[18px] font-semibold tracking-tight text-ink">
              Martín <span className="font-normal text-muted">Escudero</span>
            </span>
          </a>
          <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-muted">
            Desarrollador Full Stack. Sitio desarrollado con dedicación y pasión por el desarrollo web.
          </p>
          <div className="mt-5 flex gap-2.5">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-full border border-line bg-card text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent-deep"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <nav className="grid grid-cols-2 gap-8 text-[13.5px] sm:grid-cols-3" aria-label="Enlaces de pie de página">
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">Navegación</h3>
            <ul className="mt-4 space-y-2.5 text-muted">
              <li><a className="transition-colors hover:text-ink" href="#inicio">Inicio</a></li>
              <li><a className="transition-colors hover:text-ink" href="#sobremi">Sobre mí</a></li>
              <li><a className="transition-colors hover:text-ink" href="#tecnologias">Tecnologías</a></li>
              <li><a className="transition-colors hover:text-ink" href="#certificacion">Certificación</a></li>
              {/* TODO: reactiva cuando publiques tus proyectos <li><a href="#proyectos">Proyectos</a></li> */}
              <li><a className="transition-colors hover:text-ink" href="#contacto">Contacto</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">Contacto</h3>
            <ul className="mt-4 space-y-2.5 text-muted">
              <li><a className="transition-colors hover:text-ink" href="https://wa.me/5492613907099" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a className="transition-colors hover:text-ink" href="https://www.linkedin.com/in/martin-escudero-466586303" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a className="transition-colors hover:text-ink" href="mailto:MartinDeveloperWeb@gmail.com">Email</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">Recursos</h3>
            <ul className="mt-4 space-y-2.5 text-muted">
              <li><a className="transition-colors hover:text-ink" href={`${import.meta.env.BASE_URL}cv-escudero.pdf`} download="CV-Martin-Escudero.pdf">Descargar CV</a></li>
              <li><a className="transition-colors hover:text-ink" href="#inicio">Volver arriba ↑</a></li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 px-5 py-6 text-[12.5px] text-muted sm:flex-row sm:px-10">
          <p>
            © {new Date().getFullYear()} — <span className="font-medium text-ink">Martín Escudero.</span> Todos los derechos reservados.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Disponible para nuevos proyectos
          </p>
        </div>
      </div>
    </footer>
  );
}
