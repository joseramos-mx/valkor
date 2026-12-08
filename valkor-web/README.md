# Valkor · web

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind 4 · shadcn/ui · GSAP + Lenis · d3 · ogl · Phosphor.
Especificación completa: `../valkor-web-brief.md`.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

- Copy: `content/es.ts` (todo el texto; para inglés crear `content/en.ts` con la misma forma).
- Logo: `public/brand/` — `valkor-logo-original.png` es el archivo original; monograma y wordmark se
  recortaron de él con `node scripts/split-logo.mjs` (también genera `app/icon.png` y `app/opengraph-image.png`).
- Tipo de cambio: `/api/fx` (Frankfurter → ExchangeRate-API), caché 1 h con `use cache` + `cacheLife` en `lib/fx.ts`.
- Formulario: Server Action en `app/actions.ts` (zod). Por ahora solo registra en la consola del servidor.
- Variables de entorno: `NEXT_PUBLIC_SITE_URL` (dominio para Open Graph).

Pendientes: busca `TODO [PENDIENTE]` en el código.
