import { useEffect, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { Download, MessageCircle, Mail, MapPin, ArrowRight } from "lucide-react";
import { LinkedinIcon } from "./icons";

const PHRASES = [
  "Developer Full Stack",
  "Backend Developer",
  "Frontend Lover",
  "JavaScript Enthusiast",
];

/* Efecto typewriter sin dependencias externas */
function useTypewriter(phrases, { typeSpeed = 75, pause = 1500 } = {}) {
  const reduce = useReducedMotion();
  const [text, setText] = useState(() => (reduce ? phrases[0] : ""));

  useEffect(() => {
    if (reduce) return;
    let phrase = 0;
    let char = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const current = phrases[phrase];
      char += deleting ? -1 : 1;
      setText(current.slice(0, char));

      let delay = deleting ? 35 : typeSpeed;
      if (!deleting && char === current.length) {
        delay = pause;
        deleting = true;
      } else if (deleting && char === 0) {
        deleting = false;
        phrase = (phrase + 1) % phrases.length;
        delay = 350;
      }
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, [reduce, phrases, typeSpeed, pause]);

  return text;
}

const SOCIALS = [
  {
    label: "WhatsApp",
    href: "https://wa.me/5492613907099",
    icon: MessageCircle,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/martin-escudero-466586303",
    icon: LinkedinIcon,
  },
  {
    label: "Email",
    href: "mailto:MartinDeveloperWeb@gmail.com",
    icon: Mail,
  },
];

const STATS = [
  { value: "Full Stack", label: "Cobertura frontend + backend" },
  { value: "10", label: "Tecnologías en el stack" },
  { value: "60 hs", label: "Certificación en QA" },
];

export default function Hero() {
  const typed = useTypewriter(PHRASES);

  return (
    <section
      id="inicio"
      className="relative scroll-mt-20 overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Presentación */}
          <div>
            <m.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.14em] text-muted"
            >
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              Disponible · Mendoza, Argentina
            </m.p>

            <m.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-[clamp(2.6rem,7vw,4.9rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink"
            >
              Hola, soy
              <br />
              Martín <span className="text-gradient">Escudero</span>
            </m.h1>

            <m.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-5 min-h-[2rem] text-lg font-medium text-accent-deep sm:text-xl"
              aria-hidden="true"
            >
              {typed}
              <span className="ml-1 inline-block h-[1.05em] w-[2px] -mb-[3px] animate-pulse bg-accent" />
            </m.p>
            <span className="sr-only">Developer Full Stack</span>

            <m.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-4 max-w-[540px] text-[1.02rem] leading-[1.8] text-muted"
            >
              Desarrollador Full Stack apasionado por construir soluciones digitales
              modernas, escalables y centradas en el usuario.
            </m.p>

            <m.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
            >
              <a
                href={`${import.meta.env.BASE_URL}cv-escudero.pdf`}
                download="CV-Martin-Escudero.pdf"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[14px] font-medium text-bg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-12px_rgba(26,26,26,0.6)]"
              >
                <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                Descargar CV
              </a>
              <a
                href="#contacto"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-line bg-transparent px-7 py-3.5 text-[14px] font-medium text-ink transition-all duration-200 hover:border-accent hover:bg-accent-soft"
              >
                Contactarme
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </m.div>

            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-7 flex items-center gap-2.5"
            >
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent-deep"
                >
                  <s.icon className="h-[18px] w-[18px]" />
                </a>
              ))}
              <span className="ml-1 inline-flex items-center gap-1.5 text-[12.5px] text-muted">
                <MapPin className="h-3.5 w-3.5" />
                Trabajo remoto
              </span>
            </m.div>
          </div>

          {/* Retrato */}
          <m.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[300px] lg:max-w-[340px]"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full bg-[radial-gradient(closest-side,rgba(153,102,255,0.18),transparent)] blur-2xl"
            />
            <div className="relative overflow-hidden rounded-[26px] border border-line bg-card p-2 shadow-[0_28px_70px_-38px_rgba(26,26,26,0.55)]">
              <picture>
                <source srcSet={`${import.meta.env.BASE_URL}foto-perfil.webp`} type="image/webp" />
                <img
                  src={`${import.meta.env.BASE_URL}foto-perfil.jpg`}
                  alt="Foto de Martín Escudero"
                  className="aspect-[4/5] w-full rounded-[20px] object-cover object-[50%_18%]"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
            </div>
            <span className="absolute -bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-card px-3.5 py-1.5 text-[11.5px] font-medium text-ink shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Disponible para trabajar
            </span>
          </m.div>
        </div>

        {/* Datos rápidos */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 grid gap-6 border-t border-line pt-8 sm:grid-cols-3"
        >
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="font-display text-[1.9rem] font-semibold leading-none tracking-tight text-ink">
                {s.value}
              </p>
              <p className="mt-2 text-[12.5px] text-muted">{s.label}</p>
            </div>
          ))}
        </m.div>
      </div>
    </section>
  );
}
