import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, m } from "framer-motion";
import { Send, Loader2, CheckCircle2, X, MessageCircle, MapPin, ArrowUpRight } from "lucide-react";
import { LinkedinIcon } from "./icons";
import Reveal from "./Reveal";

const EMAIL = "MartinDeveloperWeb@gmail.com";
const EMAIL_HREF = `mailto:${EMAIL}`;

const SOCIALS = [
  {
    label: "WhatsApp",
    handle: "+54 9 261 390-7099",
    href: "https://wa.me/5492613907099",
    icon: MessageCircle,
  },
  {
    label: "LinkedIn",
    handle: "martin-escudero",
    href: "https://www.linkedin.com/in/martin-escudero-466586303",
    icon: LinkedinIcon,
  },
];

const ROLES = ["Full Stack", "Frontend", "Backend", "QA", "Trabajo remoto"];

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error | config
  const [showModal, setShowModal] = useState(false);
  const modalTimer = useRef(null);
  const closeBtnRef = useRef(null);
  const lastFocused = useRef(null);

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const isConfigured = Boolean(serviceId && templateId && publicKey);

  const closeModal = () => {
    clearTimeout(modalTimer.current);
    setShowModal(false);
  };

  /* Modal accesible: Escape cierra, autofocus al abrir, retorno de foco al cerrar */
  useEffect(() => {
    if (!showModal) return;
    lastFocused.current = document.activeElement;
    closeBtnRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (lastFocused.current instanceof HTMLElement && document.contains(lastFocused.current)) {
        lastFocused.current.focus();
      }
    };
  }, [showModal]);

  /* Limpieza del auto-cierre si el componente se desmonta con el modal abierto */
  useEffect(() => () => clearTimeout(modalTimer.current), []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    // Honeypot anti-spam: los bots completan este campo oculto
    const honeypot = formRef.current?.querySelector('[name="company"]')?.value;
    if (honeypot) return;
    // Sin credenciales (ej. deploy sin secrets): no intentar el envío
    if (!isConfigured) {
      setStatus("config");
      return;
    }
    setStatus("sending");

    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, {
        publicKey,
      });
      formRef.current.reset();
      setStatus("success");
      setShowModal(true);
      modalTimer.current = setTimeout(() => setShowModal(false), 5000);
    } catch (err) {
      if (import.meta.env.DEV) console.error("Error al enviar el mensaje:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contacto" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-10 md:py-28">
        {/* Banda destacada */}
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-ink px-7 py-12 sm:px-14 sm:py-16">
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent opacity-20 blur-3xl"
            />
            <div className="relative">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
                Disponible para nuevos proyectos
              </p>
              <h2 className="mt-4 max-w-[18ch] font-display text-[clamp(1.9rem,4.4vw,2.9rem)] font-semibold leading-[1.1] tracking-tight text-bg">
                ¿Construimos algo <span className="text-gradient">juntos?</span>
              </h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {ROLES.map((r) => (
                  <span
                    key={r}
                    className="rounded-full border border-white/20 px-4 py-1.5 text-[12px] font-medium text-white/75 transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-white"
                  >
                    {r}
                  </span>
                ))}
              </div>
              <a
                href={EMAIL_HREF}
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[13.5px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-deep hover:shadow-[0_14px_30px_-12px_rgba(153,102,255,0.8)]"
              >
                Escribime
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-16">
          <p className="section-label">Contacto</p>
          <h2 className="section-title mt-3">Hablemos de tu proyecto</h2>
          <p className="section-headline">
            Contame tu idea o proyecto y te respondo a la brevedad. También podés escribirme por estos medios:
          </p>
        </Reveal>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Medios directos */}
          <Reveal delay={0.05}>
            <div>
              <a href={EMAIL_HREF} className="group inline-block max-w-full">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Email</span>
                <span className="mt-1 block break-all border-b-2 border-accent pb-1 font-display text-[clamp(1.1rem,2.4vw,1.45rem)] font-semibold tracking-tight text-ink transition-colors duration-200 group-hover:text-accent-deep">
                  {EMAIL}
                </span>
              </a>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-lift flex items-center gap-3 rounded-xl border border-line bg-card px-4 py-3.5"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent-deep">
                        <s.icon className="h-[18px] w-[18px]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[13px] font-medium text-ink">{s.label}</span>
                        <span className="block truncate text-[11.5px] text-muted">{s.handle}</span>
                      </span>
                    </a>
                  </li>
                ))}
                <li className="sm:col-span-2 lg:col-span-1 xl:col-span-2">
                  <div className="flex items-center gap-3 rounded-xl border border-line bg-card px-4 py-3.5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent-deep">
                      <MapPin className="h-[18px] w-[18px]" />
                    </span>
                    <span>
                      <span className="block text-[13px] font-medium text-ink">Mendoza, Argentina</span>
                      <span className="block text-[11.5px] text-muted">Trabajo remoto</span>
                    </span>
                  </div>
                </li>
              </ul>

              <p className="mt-6 flex items-center gap-2 text-[12.5px] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Disponible para nuevos proyectos
              </p>
            </div>
          </Reveal>

          {/* Formulario */}
          <Reveal delay={0.1}>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="rounded-2xl border border-line bg-card p-6 sm:p-8"
              aria-label="Formulario de contacto"
            >
              {/* Honeypot anti-spam: invisible para personas */}
              <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
                <label>
                  Empresa
                  <input name="company" type="text" autoComplete="off" tabIndex={-1} />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-[12.5px] font-medium text-ink">
                    Nombre
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Tu nombre"
                    className="field"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-[12.5px] font-medium text-ink">
                    Correo
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="tu@correo.com"
                    className="field"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="mensaje" className="mb-1.5 block text-[12.5px] font-medium text-ink">
                  Mensaje
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={2000}
                  placeholder="Contame sobre tu proyecto… (mínimo 10 caracteres)"
                  className="field resize-none"
                />
              </div>

              {status === "error" && (
                <p role="alert" className="mt-4 rounded-xl border border-rose-600/20 bg-rose-500/8 px-4 py-3 text-[13px] text-rose-700">
                  Hubo un error al enviar tu mensaje. Intentá nuevamente o escribime por WhatsApp.
                </p>
              )}

              {status === "config" && (
                <p role="alert" className="mt-4 rounded-xl border border-amber-600/20 bg-amber-400/10 px-4 py-3 text-[13px] text-amber-800">
                  El formulario no está disponible en este momento. Escribime por{" "}
                  <a href="https://wa.me/5492613907099" target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                    WhatsApp
                  </a>{" "}
                  o por{" "}
                  <a href={EMAIL_HREF} className="font-semibold underline">
                    email
                  </a>
                  .
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-8 py-3.5 text-[14px] font-semibold text-white transition-all duration-200 hover:bg-accent-deep hover:shadow-[0_14px_30px_-12px_rgba(153,102,255,0.75)] active:scale-[0.99] disabled:pointer-events-none disabled:opacity-60"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Enviando…
                  </>
                ) : (
                  <>
                    Enviar mensaje
                    <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>

      {/* Modal de éxito */}
      <AnimatePresence>
        {showModal && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] grid place-items-center bg-ink/40 px-5 backdrop-blur-sm"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-label="Mensaje enviado"
          >
            <m.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-sm rounded-3xl border border-line bg-card p-8 text-center shadow-[0_30px_80px_-24px_rgba(26,26,26,0.45)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeBtnRef}
                onClick={closeModal}
                aria-label="Cerrar"
                className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-lg text-muted transition-colors hover:bg-tag hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-emerald-600/20 bg-emerald-500/10">
                <CheckCircle2 className="h-8 w-8 text-emerald-600" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink">
                ¡Mensaje enviado con éxito!
              </h3>
              <p className="mt-2 text-[13.5px] text-muted">
                Gracias por contactarte. Me comunicaré a la brevedad.
              </p>
              <button
                onClick={closeModal}
                className="mt-6 w-full rounded-full border border-line bg-bg px-6 py-2.5 text-[13.5px] font-medium text-ink transition-colors hover:bg-tag"
              >
                Cerrar
              </button>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
