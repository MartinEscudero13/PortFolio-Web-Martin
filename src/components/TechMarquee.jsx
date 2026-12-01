const ITEMS = [
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "JavaScript",
  "React",
  "Python",
  "PHP",
  "Java",
  "MySQL",
  "PostgreSQL",
];

/* Banda decorativa: la misma información del stack, en movimiento continuo */
export default function TechMarquee() {
  const row = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-line bg-card py-5"
    >
      <div className="flex w-max animate-marquee items-center gap-8">
        {row.map((t, i) => (
          <span
            key={`${t}-${i}`}
            className="flex items-center gap-8 whitespace-nowrap font-display text-[15px] font-medium tracking-tight text-muted"
          >
            {t}
            <span className="h-1 w-1 rounded-full bg-accent/50" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-bg to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-bg to-transparent sm:w-28" />
    </div>
  );
}
