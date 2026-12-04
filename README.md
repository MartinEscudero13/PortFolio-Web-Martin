# Martín Escudero — Portfolio Full Stack

Portfolio personal de **Martín Escudero**, Desarrollador Full Stack. Diseño editorial claro
(crema cálido y acento violeta) con tipografía serif **Fraunces** + **Sora**, optimizado para
rendimiento en móvil y desktop.

## Stack

- **React 19 + Vite 8** — UI y build (animaciones vía `LazyMotion` + `domAnimation`)
- **Tailwind CSS v4** — estilos y sistema de diseño (`@theme` con tokens del sitio)
- **Framer Motion** — animaciones (scroll-reveal, modal, preloader)
- **Lucide** — iconos (+ 1 icono de marca propio en `src/components/icons.jsx`)
- **EmailJS** — formulario de contacto con honeypot anti-spam (sin backend)

## Secciones

Preloader sobrio · Inicio (retrato + typewriter + redes + datos + CV) · Sobre mí + Cómo trabajo ·
Marquesina de tecnologías · Tecnologías (10 skills con niveles) · Certificación QA · Proyectos ·
Contacto (banda destacada + EmailJS + modal).

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint     # oxlint
npm run build    # salida en dist/
npm run preview  # previsualizar el build
```

## Variables de entorno

Copiá `.env.example` a `.env` y completá tus claves de
[EmailJS](https://dashboard.emailjs.com):

```bash
VITE_EMAILJS_SERVICE_ID=tu_service_id
VITE_EMAILJS_TEMPLATE_ID=tu_template_id
VITE_EMAILJS_PUBLIC_KEY=tu_public_key
```

> El `.env` está en `.gitignore` y **no se sube a GitHub**. Los IDs de EmailJS
> son públicos (se incluyen en el bundle), por eso el workflow los define directo.
> Si faltan, el formulario muestra un aviso con medios alternativos en vez de fallar.

## Deploy en GitHub Pages

1. Subí el repo a GitHub. El workflow ya incluye los IDs públicos de EmailJS
   en `.github/workflows/deploy.yml` (no son secretos: viajan en el bundle).
   Si preferís usar secrets, reemplazá esos valores por
   `${{ secrets.VITE_EMAILJS_SERVICE_ID }}`, etc. y cargalos en
   *Settings → Secrets and variables → Actions*.
2. Activá Pages: *Settings → Pages → Source: GitHub Actions*.
3. Cada push a `main` ejecuta `.github/workflows/deploy.yml` (instala, buildea
   con los secrets y publica `dist/`). El `base: "./"` de `vite.config.js`
   hace que funcione tanto en `usuario.github.io/repo/` como en dominio propio.

## Proyectos

La sección `Proyectos` está activa. Para sumar uno nuevo, agregá un objeto al
array `PROJECTS` en `src/components/Projects.jsx` con `icon`, `img` (archivo en
`public/`), `alt`, `title`, `desc`, `tags` y `href`. Si la imagen es `.png`,
conviene generar también el `.webp` con el mismo nombre base (el componente lo
usa vía `<picture>`).

El proyecto actual (**Tu Rincón Pet & +**) enlaza a su demo pública con datos de
ejemplo; el repositorio es privado y no se enlaza.

## Notas de rendimiento

- Imágenes en WebP con fallback JPEG/PNG (`sharp`, scripts ad-hoc, no dependencia).
- Secciones bajo el fold en chunks separados (`React.lazy` + `Suspense`) para acelerar la primera pintura.
- Fondo sin canvas ni partículas: sólo capas estáticas (halos + retícula de puntos).
- Movimiento respetado con `prefers-reduced-motion` (animaciones y marquesina desactivadas).
- Rollback de seguridad: tag `pre-perf` / rama `backup/pre-perf`.
