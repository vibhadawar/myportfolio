# Software Engineer Portfolio

Production-quality dark-themed developer portfolio built for a 3rd-year B.Tech Information Technology student using React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React, React Router, and EmailJS.

## Architecture & Highlights

- **Single Source of Truth**: Customize all profile details, DSA stats, skills, projects, experience, and achievements in `src/data/portfolio.ts`.
- **Routed Views**:
  - `/` — Hero telemetry console, About Bento Grid, Filterable Skills Matrix, Featured Projects with SVG architecture schematics, Experience Timeline, and EmailJS Contact Form.
  - `/projects/:slug` — Dedicated architectural case study pages with layered diagrams, benchmarks, and design tradeoffs.
  - `/resume` — Clean printable interactive resume (`window.print()` with `@media print` styling).
- **Accessible Native Overlays**: Quick Spec modals and the `Cmd/Ctrl + K` Command Palette use the native `<dialog>` element (`showModal()`, `closedby="any"` + pointer-outside fallback, and `overscroll-behavior: contain`).
- **Accessible Form Validation**: Post-interaction `:user-invalid` / `:user-valid` styling paired with `aria-invalid` and `aria-describedby` error linking.
- **Vercel Ready**: Includes `vercel.json` SPA rewrites and immutable asset caching headers.

## Local Development

```bash
npm install
npm run dev
```

## EmailJS Setup

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Add your `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` from [EmailJS](https://www.emailjs.com/).
3. Without credentials, the contact form runs cleanly in validated preview mode.

## Production Build

```bash
npm run build
npm run preview
```
