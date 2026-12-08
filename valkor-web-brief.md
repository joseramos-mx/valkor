# Valkor · Brief para construir la web (Claude Code)

> Pega este archivo completo en Claude Code. Es el brief y la especificación de la web de Valkor: stack, marca, componentes, secciones, copy y criterios de aceptación. Todo el copy viene de la lexis de marca y la misión/visión/valores ya trabajados. Lo que todavía no confirman los socios está marcado como **[PENDIENTE]**.

---

## 0. Qué es Valkor (contexto para escribir y diseñar)

Valkor es un **intermediario comercial internacional**. Conecta a compradores y vendedores de distintos países, negocia el mejor precio para los dos y cierra tratos que impulsan negocios y ciudades. Arranca con **minería y metales**; después, cualquier producto que un país produce y otro no. Cliente B2B, no consumidor final.

- **Concepto de marca:** la conexión que da corriente. Dos partes que se necesitan y no se conocen; Valkor las conecta; la corriente impulsa a ambas, a sus familias y a sus ciudades.
- **Esencia (interna):** «Conexión que impulsa».
- **Lexis / headline:** «Connecting to empower» (versión en inglés de la esencia). **[PENDIENTE]** confirmar con los socios.
- **Tono:** seguro y directo, claro y concreto, cálido sin ser informal, global con raíz latinoamericana, ambicioso con fundamento. Frases cortas; un dato vale más que un adjetivo. Nunca vende humo.
- **Vocabulario de marca:** conectar, conexión, corriente, impulso, impulsar, acelerar, circuito, encender. Una o dos por pieza, no más.
- **Prohibido:** inventar cifras, clientes, testimonios o logos de clientes. Si falta un dato, deja un placeholder visible y márcalo con `// TODO [PENDIENTE]`.

---

## 1. Stack y setup

| Pieza | Elección |
|---|---|
| Framework | Next.js (App Router, última estable) + React + **TypeScript** |
| Estilos | **Tailwind CSS 4** (configuración en CSS con `@theme`, sin `tailwind.config.js`) |
| Componentes base | **shadcn/ui** (estructura estándar con `components/ui`) |
| Tipografía | **Geist** (sans) y **Geist Mono** vía `next/font/google` |
| Iconos | **Phosphor Icons** (`@phosphor-icons/react`). No usar lucide-react aunque las instrucciones de algún componente lo sugieran. |
| Animación | **GSAP** + `@gsap/react` (`useGSAP`) + `ScrollTrigger` |
| Smooth scroll | **Lenis** (`lenis`, con `lenis/react`) sincronizado con GSAP |
| Visuales | `d3` (globo punteado), `ogl` (MicroSlats de React Bits) |
| Referencias de UI | [skiper-ui.com](https://skiper-ui.com), [21st.dev](https://21st.dev), [reactbits.dev](https://reactbits.dev) |

### 1.1 Crear el proyecto

```bash
npx create-next-app@latest valkor-web --typescript --tailwind --eslint --app --src-dir=false --import-alias "@/*"
cd valkor-web
npx shadcn@latest init            # elige estilo "new-york", base color "neutral", CSS variables: sí
npx shadcn@latest add button sheet navigation-menu tooltip input textarea select label separator
npm i gsap @gsap/react lenis d3 ogl @phosphor-icons/react tw-animate-css
npm i -D @types/d3 @types/geojson
```

Si el proyecto ya existe, verifica que tenga TypeScript, Tailwind 4 y `components.json` de shadcn; si falta algo, instálalo con los comandos de arriba.

### 1.2 Por qué `components/ui`

shadcn y los registros de 21st.dev, skiper ui y React Bits instalan en `@/components/ui` por convención (definido en `components.json`, alias `ui`). Mantener esa carpeta hace que `npx shadcn add <url-del-registro>` funcione sin mover archivos y que los imports `@/components/ui/...` de los ejemplos copiados sigan siendo válidos. Si `components.json` apunta a otra ruta, cámbiala a `@/components/ui`.

### 1.3 Estructura de carpetas

```
app/
  layout.tsx              # fuentes, <html class="dark">, SmoothScroll, CustomCursor, Navbar, Footer
  page.tsx                # compone las secciones en orden
  globals.css             # Tailwind 4 + tokens de Valkor
  api/fx/route.ts         # tipo de cambio con caché y fallback
components/
  ui/                     # shadcn + componentes de terceros (globo, micro-slats, etc.)
    wireframe-dotted-globe.tsx
    micro-slats.jsx
    micro-slats.d.ts
    micro-slats.css
  layout/
    navbar.tsx
    mega-menu.tsx
    nav-clock.tsx
    fx-ticker.tsx
    footer.tsx
  providers/
    smooth-scroll.tsx
    custom-cursor.tsx
  sections/
    hero.tsx
    historia.tsx
    servicios.tsx
    proceso.tsx
    industrias.tsx
    valores.tsx
    mision-vision.tsx
    cta-contacto.tsx
content/
  es.ts                   # todo el copy en un solo lugar (listo para agregar en.ts)
lib/
  fx.ts
public/
  brand/                  # archivos ORIGINALES del logo (no recrear)
  geo/ne_110m_land.json   # mapa local para el globo
```

---

## 2. Marca y diseño

### 2.1 Logo

- Usa **los archivos originales del logo** que entrega Norks en `public/brand/`: monograma (V blanca con diagonal dorada) y wordmark «VALKOR» en tipografía extendida.
- **No redibujes, no reinterpretes y no recrees el logo con texto o SVG hecho a mano.** Si falta una versión (por ejemplo la positiva, en negro sobre blanco, para la navbar blanca), deja un placeholder con `// TODO [PENDIENTE] pedir versión positiva del logo` y usa temporalmente el archivo existente sobre un fondo que funcione.
- Área de respeto mínima: la altura de la «V» del wordmark alrededor del logo.

### 2.2 Paleta (sustituye al naranja del mockup)

El mockup usa naranja como acento. **La web usa los colores del logo**: negro, blanco y el dorado del monograma. El dorado se muestreó del archivo del logo: **`#C4A77B`**. Todo lo que en el mockup es naranja (puntos del globo, arcos, nodos, esquinas de las tarjetas de métricas, cifras) pasa a dorado. El botón azul «Login» del mockup también desaparece: los botones son negro, blanco o dorado.

| Token | Hex | Uso |
|---|---|---|
| `ink` | `#000000` | Negro del logo; fondos de hero y secciones de impacto |
| `background` (dark) | `#0A0A0A` | Fondo general del sitio |
| `surface` | `#111111` | Tarjetas, mega-menú |
| `surface-2` | `#171717` | Hover de tarjetas, inputs |
| `line` | `#262626` | Bordes y divisores |
| `white` | `#FFFFFF` | Texto principal en oscuro; navbar |
| `muted` | `#A3A3A3` | Texto secundario en oscuro |
| `gold` | `#C4A77B` | Acento: puntos del globo, arcos, CTAs destacados, cifras, subrayados |
| `gold-soft` | `#D8C3A0` | Hover del dorado, brillos |
| `gold-deep` | `#8E7550` | Dorado sobre fondo claro (solo elementos gráficos o texto grande) |

**Reglas de uso:**
- El sitio es mayormente oscuro (`<html class="dark">`). La navbar es blanca, como en el mockup.
- El dorado es acento, no fondo: máximo ~10 % de la superficie de cualquier pantalla.
- Contraste: `#C4A77B` sobre negro da ~9:1 (bien para cualquier texto). Sobre blanco da ~2.3:1, así que **en fondos claros el dorado nunca va en texto pequeño**; usa `gold-deep` solo para texto ≥ 24 px o para líneas y detalles.
- Nada de morados, azules ni naranjas. Los componentes de terceros que traen color por defecto se recolorean.

### 2.3 `app/globals.css`

Conserva el bloque `@theme inline` que genera shadcn (el mapeo `--color-*: var(--*)`) y reemplaza los valores de `:root` y `.dark` por estos. Agrega los tokens dorados.

```css
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);

  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);

  /* Valkor */
  --color-ink: #000000;
  --color-surface: #111111;
  --color-surface-2: #171717;
  --color-line: #262626;
  --color-gold: #C4A77B;
  --color-gold-soft: #D8C3A0;
  --color-gold-deep: #8E7550;

  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}

:root {
  --radius: 0.375rem;
  --background: #FFFFFF;
  --foreground: #0A0A0A;
  --card: #F5F3EF;
  --card-foreground: #0A0A0A;
  --popover: #FFFFFF;
  --popover-foreground: #0A0A0A;
  --primary: #0A0A0A;
  --primary-foreground: #FFFFFF;
  --secondary: #F2EFEA;
  --secondary-foreground: #0A0A0A;
  --muted: #F2EFEA;
  --muted-foreground: #5C5C5C;
  --accent: #C4A77B;
  --accent-foreground: #0A0A0A;
  --destructive: #DC2626;
  --destructive-foreground: #FFFFFF;
  --border: #E5E1DA;
  --input: #E5E1DA;
  --ring: rgb(196 167 123 / 0.5);
}

.dark {
  --background: #0A0A0A;
  --foreground: #FFFFFF;
  --card: #111111;
  --card-foreground: #FFFFFF;
  --popover: #111111;
  --popover-foreground: #FFFFFF;
  --primary: #FFFFFF;
  --primary-foreground: #0A0A0A;
  --secondary: #171717;
  --secondary-foreground: #FFFFFF;
  --muted: #171717;
  --muted-foreground: #A3A3A3;
  --accent: #C4A77B;
  --accent-foreground: #0A0A0A;
  --destructive: #E5484D;
  --destructive-foreground: #FFFFFF;
  --border: #262626;
  --input: #262626;
  --ring: rgb(196 167 123 / 0.4);
}

@layer base {
  * { @apply border-border; }
  html { @apply bg-background text-foreground antialiased; }
  ::selection { background: #C4A77B; color: #000; }
  /* Lenis */
  html.lenis, html.lenis body { height: auto; }
  .lenis.lenis-smooth { scroll-behavior: auto !important; }
  .lenis.lenis-smooth [data-lenis-prevent] { overscroll-behavior: contain; }
  /* Cursor personalizado: ocultar el nativo solo en punteros finos */
  @media (pointer: fine) and (prefers-reduced-motion: no-preference) {
    html.has-custom-cursor, html.has-custom-cursor * { cursor: none !important; }
  }
}
```

### 2.4 Tipografía

`app/layout.tsx`:

```tsx
import { Geist, Geist_Mono } from "next/font/google"
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })
// <html lang="es" className={`dark ${geistSans.variable} ${geistMono.variable}`}>
```

| Uso | Estilo |
|---|---|
| H1 hero | Geist 400, `clamp(3rem, 7vw, 6.5rem)`, tracking `-0.03em`, leading 1 |
| H2 sección | Geist 400, `clamp(2rem, 4vw, 3.5rem)`, tracking `-0.02em` |
| Cuerpo | Geist 400, 16–18 px, `text-muted-foreground` en oscuro |
| Eyebrow / etiquetas | **Geist Mono** 11–12 px, uppercase, tracking `0.2em`, dorado o `muted` |
| Cifras, reloj, tipo de cambio | **Geist Mono** con `tabular-nums` |

El wordmark del logo usa una tipografía extendida propia: **no** intentes imitarla con Geist; el logo siempre es imagen.

### 2.5 Lenguaje visual (tomado del mockup)

- Fondos negros planos, líneas finas `line`, mucho aire.
- Tarjetas de métricas con **esquinas en escuadra** (brackets) en las 4 esquinas y borde punteado entre ellas, en dorado.
- Etiquetas en Geist Mono con aspecto de instrumento: coordenadas, horas, tipo de cambio.
- Movimiento sobrio: entradas con fade + 12–24 px de desplazamiento, `power3.out`, 0.6–0.9 s. Un solo efecto protagonista por sección.

---

## 3. Comportamientos globales

### 3.1 Smooth scroll (Lenis + GSAP)

`components/providers/smooth-scroll.tsx`. Un solo reloj: GSAP maneja el `raf` de Lenis y ScrollTrigger se actualiza en cada scroll.

```tsx
"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { ReactLenis, type LenisRef } from "lenis/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    const lenis = lenisRef.current?.lenis
    lenis?.on("scroll", ScrollTrigger.update)
    return () => {
      gsap.ticker.remove(update)
      lenis?.off("scroll", ScrollTrigger.update)
    }
  }, [])

  return (
    <ReactLenis root ref={lenisRef} options={{ autoRaf: false, lerp: 0.1, smoothWheel: true }}>
      {children}
    </ReactLenis>
  )
}
```

- Con `prefers-reduced-motion: reduce`, no montes Lenis (scroll nativo).
- Los anclas del menú (`#servicios`, etc.) usan `lenis.scrollTo(target, { offset: -80 })`.
- Cualquier elemento con scroll propio (el mega-menú en móvil) lleva `data-lenis-prevent`.

### 3.2 Cursor personalizado suave

`components/providers/custom-cursor.tsx`. Dos capas: un punto de 6 px que sigue al puntero casi sin retraso y un anillo de 32 px que lo sigue con inercia. Referencia de sensación: los cursores de React Bits (Target Cursor) y skiper ui, pero implementación propia y ligera.

```tsx
"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine || reduced || !dot.current || !ring.current) return

    document.documentElement.classList.add("has-custom-cursor")
    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50, opacity: 0 })

    const dotX = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power3" })
    const dotY = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power3" })
    const ringX = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" })
    const ringY = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" })

    const move = (e: PointerEvent) => {
      gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.2, overwrite: "auto" })
      dotX(e.clientX); dotY(e.clientY); ringX(e.clientX); ringY(e.clientY)
    }
    const over = (e: PointerEvent) => {
      const interactive = (e.target as HTMLElement).closest("a, button, [role='button'], input, textarea, select, [data-cursor='hover']")
      gsap.to(ring.current, { scale: interactive ? 1.8 : 1, borderColor: interactive ? "#C4A77B" : "rgba(255,255,255,0.5)", duration: 0.3 })
      gsap.to(dot.current, { scale: interactive ? 0 : 1, duration: 0.2 })
    }
    const leave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.2 })

    window.addEventListener("pointermove", move, { passive: true })
    window.addEventListener("pointerover", over, { passive: true })
    document.addEventListener("pointerleave", leave)
    return () => {
      document.documentElement.classList.remove("has-custom-cursor")
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerover", over)
      document.removeEventListener("pointerleave", leave)
    }
  }, [])

  return (
    <>
      <div ref={ring} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] size-8 rounded-full border border-white/50 mix-blend-difference" />
      <div ref={dot} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] size-1.5 rounded-full bg-gold" />
    </>
  )
}
```

- Solo en dispositivos con puntero fino; en táctil y con movimiento reducido se queda el cursor nativo.
- Sobre la navbar blanca el anillo debe seguir viéndose (por eso `mix-blend-difference`). Verifícalo.

### 3.3 Reloj en la navbar (derecha)

`components/layout/nav-clock.tsx`. Hora de la Ciudad de México en Geist Mono, con segundos. Al pasar el cursor (Tooltip de shadcn) muestra las otras plazas de la red: Shanghái, Tokio, Nueva York. Se renderiza solo en cliente para evitar errores de hidratación.

```tsx
"use client"

import { useEffect, useState } from "react"

const CITIES = [
  { label: "CDMX", tz: "America/Mexico_City" },
  { label: "SHA", tz: "Asia/Shanghai" },
  { label: "TYO", tz: "Asia/Tokyo" },
  { label: "NYC", tz: "America/New_York" },
] as const

const fmt = (tz: string) =>
  new Intl.DateTimeFormat("es-MX", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })

export function NavClock() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  const main = CITIES[0]
  return (
    <span className="font-mono text-[11px] tabular-nums tracking-wider text-neutral-500">
      <span className="text-neutral-400">{main.label}</span>{" "}
      <time suppressHydrationWarning>{now ? fmt(main.tz).format(now) : "--:--:--"}</time>
    </span>
  )
  // Envuelve en <Tooltip> con la lista de CITIES restantes, mismo formato.
}
```

### 3.4 Tipo de cambio USD/MXN y JPY/MXN

**Fuente principal: [Frankfurter](https://frankfurter.dev)** — gratuita, sin API key, open source, datos de referencia del Banco Central Europeo (incluye MXN y JPY). Se publica una vez al día hábil (~16:00 CET), así que es **tipo de cambio de referencia, no en tiempo real**; la UI debe decirlo.

**Fallback: [ExchangeRate-API open access](https://www.exchangerate-api.com/docs/free)** (`https://open.er-api.com/v6/latest/USD`), sin key, actualización diaria; exige un enlace de atribución visible ("Rates by Exchange Rate API") cuando se usa.

**Último recurso:** el último valor bueno guardado en `localStorage`, marcado como desactualizado.

> Mejora opcional **[PENDIENTE]**: para el **FIX oficial de Banxico** (USD/MXN), usar la API SIE de Banxico (serie `SF43718`), gratuita con token. Requiere registrarse y guardar `BANXICO_TOKEN` en variables de entorno.

Verifica que ambos endpoints respondan antes de dar por terminado; si alguno cambió de forma, ajusta el parser.

`app/api/fx/route.ts` (caché en servidor de 1 h; el cliente consulta cada 15 min):

```ts
import { NextResponse } from "next/server"

export const revalidate = 3600

export type FxPayload = {
  usdMxn: number
  jpyMxn: number
  date: string
  source: "frankfurter" | "exchangerate-api"
}

async function fromFrankfurter(): Promise<FxPayload> {
  const r = await fetch("https://api.frankfurter.dev/v1/latest?base=USD&symbols=MXN,JPY", { next: { revalidate: 3600 } })
  if (!r.ok) throw new Error(`frankfurter ${r.status}`)
  const j = (await r.json()) as { date: string; rates: { MXN: number; JPY: number } }
  return { usdMxn: j.rates.MXN, jpyMxn: j.rates.MXN / j.rates.JPY, date: j.date, source: "frankfurter" }
}

async function fromExchangeRateApi(): Promise<FxPayload> {
  const r = await fetch("https://open.er-api.com/v6/latest/USD", { next: { revalidate: 3600 } })
  if (!r.ok) throw new Error(`er-api ${r.status}`)
  const j = (await r.json()) as { result: string; time_last_update_utc: string; rates: Record<string, number> }
  if (j.result !== "success") throw new Error("er-api result")
  return { usdMxn: j.rates.MXN, jpyMxn: j.rates.MXN / j.rates.JPY, date: j.time_last_update_utc, source: "exchangerate-api" }
}

export async function GET() {
  for (const get of [fromFrankfurter, fromExchangeRateApi]) {
    try {
      const data = await get()
      if (Number.isFinite(data.usdMxn) && Number.isFinite(data.jpyMxn)) {
        return NextResponse.json(data, { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } })
      }
    } catch {
      // intenta la siguiente fuente
    }
  }
  return NextResponse.json({ error: "unavailable" }, { status: 503 })
}
```

`components/layout/fx-ticker.tsx` (cliente):

- Pide `/api/fx` al montar y cada **15 min** (`setInterval`), y también al volver a la pestaña (`visibilitychange`).
- Guarda la última respuesta buena en `localStorage` (`valkor:fx`) y la muestra al instante mientras llega la nueva. Si la API responde 503, se queda con la guardada y muestra un punto gris en lugar del dorado.
- Formato (Geist Mono, `tabular-nums`):
  - `USD/MXN 17.9512` (4 decimales)
  - `JPY/MXN 0.1158` (4 decimales). Alternativa legible: `100 JPY = 11.58 MXN`.
- Un punto dorado de 6 px antes del texto indica dato vigente.
- Tooltip: «Tipo de cambio de referencia · BCE · {fecha}». Si la fuente es ExchangeRate-API, el tooltip incluye el enlace de atribución.
- Con ancho < `xl` se oculta de la navbar y aparece dentro del menú móvil y en el footer.

---

## 4. Componentes de terceros a integrar

### 4.1 Globo punteado (`components/ui/wireframe-dotted-globe.tsx`)

Basado en el componente «RotatingEarth» (d3, canvas) que pasó Norks, **adaptado** a Valkor. Cambios respecto al original:

1. **Recoloreado:** océano casi negro, contornos y retícula en blanco muy tenue, **puntos de tierra en dorado `#C4A77B`** (en el original eran gris `#999`; en el mockup, naranja).
2. **Nodos y arcos:** como en el mockup, se dibujan rutas punteadas animadas (círculo máximo) entre nodos, y cada nodo es un círculo HTML con un icono de Phosphor que sigue la rotación.
3. **Sin zoom con la rueda:** el original hacía `preventDefault()` en `wheel`, lo que rompe Lenis y el scroll de la página. Se elimina.
4. **Arrastre con Pointer Events** (mouse y táctil) y `touch-action: pan-y` para no bloquear el scroll vertical en móvil.
5. **Corrige un bug del original:** dibujaba también los puntos de la cara oculta del globo. Ahora solo se dibujan los visibles.
6. **Responsivo** con `ResizeObserver`; se pausa fuera de pantalla con `IntersectionObserver`; respeta `prefers-reduced-motion` (sin auto-rotación).
7. **Mapa local:** descarga el GeoJSON una vez a `public/geo/` y úsalo desde ahí (la URL remota queda como respaldo):

```bash
mkdir -p public/geo
curl -L -o public/geo/ne_110m_land.json \
  https://raw.githubusercontent.com/martynafford/natural-earth-geojson/refs/heads/master/110m/physical/ne_110m_land.json
```

8. Sin `console.log` ni textos en inglés («Drag to rotate» se elimina).

```tsx
"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import * as d3 from "d3"
import type { Feature, FeatureCollection, Geometry, LineString } from "geojson"

export type GlobeNode = {
  id: string
  label: string
  /** [longitud, latitud] */
  coords: [number, number]
  icon?: ReactNode
  /** Nodo destacado: relleno dorado (como el nodo naranja del mockup) */
  emphasis?: boolean
}

export type GlobeArc = { from: string; to: string }

export type GlobeColors = {
  ocean: string
  outline: string
  graticule: string
  land: string
  dots: string
  arc: string
}

const DEFAULT_COLORS: GlobeColors = {
  ocean: "#050505",
  outline: "rgba(255,255,255,0.16)",
  graticule: "rgba(255,255,255,0.06)",
  land: "rgba(255,255,255,0.10)",
  dots: "#C4A77B",
  arc: "#C4A77B",
}

const LAND_URL_LOCAL = "/geo/ne_110m_land.json"
const LAND_URL_REMOTE =
  "https://raw.githubusercontent.com/martynafford/natural-earth-geojson/refs/heads/master/110m/physical/ne_110m_land.json"

interface RotatingEarthProps {
  /** alto / ancho del lienzo; el ancho sigue al contenedor */
  aspect?: number
  className?: string
  nodes?: GlobeNode[]
  arcs?: GlobeArc[]
  colors?: Partial<GlobeColors>
  /** grados por frame */
  rotationSpeed?: number
  /** [lambda, phi] inicial; [100, -15] centra México */
  initialRotation?: [number, number]
  /** separación de la retícula de puntos (más alto = menos puntos) */
  dotSpacing?: number
  interactive?: boolean
}

const pointInPolygon = (point: [number, number], polygon: number[][]): boolean => {
  const [x, y] = point
  let inside = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i]
    const [xj, yj] = polygon[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

const pointInFeature = (point: [number, number], feature: Feature<Geometry>): boolean => {
  const g = feature.geometry
  if (g.type === "Polygon") {
    if (!pointInPolygon(point, g.coordinates[0])) return false
    for (let i = 1; i < g.coordinates.length; i++) if (pointInPolygon(point, g.coordinates[i])) return false
    return true
  }
  if (g.type === "MultiPolygon") {
    for (const polygon of g.coordinates) {
      if (!pointInPolygon(point, polygon[0])) continue
      let inHole = false
      for (let i = 1; i < polygon.length; i++) if (pointInPolygon(point, polygon[i])) { inHole = true; break }
      if (!inHole) return true
    }
  }
  return false
}

const dotsForFeature = (feature: Feature<Geometry>, spacing: number): [number, number][] => {
  const out: [number, number][] = []
  const [[minLng, minLat], [maxLng, maxLat]] = d3.geoBounds(feature)
  const step = spacing * 0.08
  for (let lng = minLng; lng <= maxLng; lng += step) {
    for (let lat = minLat; lat <= maxLat; lat += step) {
      if (pointInFeature([lng, lat], feature)) out.push([lng, lat])
    }
  }
  return out
}

export default function RotatingEarth({
  aspect = 0.8,
  className = "",
  nodes = [],
  arcs = [],
  colors,
  rotationSpeed = 0.12,
  initialRotation = [100, -15],
  dotSpacing = 16,
  interactive = true,
}: RotatingEarthProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodeRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const paletteKey = JSON.stringify({ ...DEFAULT_COLORS, ...colors })
  const geoKey = JSON.stringify({ n: nodes.map((n) => [n.id, n.coords]), arcs, initialRotation })

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!wrap || !canvas || !ctx) return

    const c: GlobeColors = JSON.parse(paletteKey)
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let cancelled = false
    let visible = true
    let autoRotate = !reduced
    let width = 0
    let height = 0
    const rotation: [number, number] = [initialRotation[0], initialRotation[1]]

    const projection = d3.geoOrthographic().clipAngle(90).rotate(rotation)
    const path = d3.geoPath(projection, ctx)
    const graticule = d3.geoGraticule10()
    const byId = new Map(nodes.map((n) => [n.id, n]))
    const arcLines: LineString[] = arcs.flatMap((a) => {
      const f = byId.get(a.from)
      const t = byId.get(a.to)
      return f && t ? [{ type: "LineString", coordinates: [f.coords, t.coords] }] : []
    })

    let land: FeatureCollection<Geometry> | null = null
    const dots: [number, number][] = []

    const render = (t: number) => {
      if (!width) return
      ctx.clearRect(0, 0, width, height)
      const [cx, cy] = projection.translate()
      const r = projection.scale()
      const rot = projection.rotate()
      const center: [number, number] = [-rot[0], -rot[1]]

      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, 2 * Math.PI)
      ctx.fillStyle = c.ocean
      ctx.fill()
      ctx.strokeStyle = c.outline
      ctx.lineWidth = 1
      ctx.stroke()

      ctx.beginPath()
      path(graticule)
      ctx.strokeStyle = c.graticule
      ctx.stroke()

      if (land) {
        ctx.beginPath()
        path(land)
        ctx.strokeStyle = c.land
        ctx.stroke()

        const dotR = Math.max(0.9, r / 260)
        ctx.beginPath()
        for (const p of dots) {
          if (d3.geoDistance(p, center) > Math.PI / 2) continue
          const xy = projection(p)
          if (!xy) continue
          ctx.moveTo(xy[0] + dotR, xy[1])
          ctx.arc(xy[0], xy[1], dotR, 0, 2 * Math.PI)
        }
        ctx.fillStyle = c.dots
        ctx.fill()
      }

      ctx.save()
      ctx.setLineDash([4, 6])
      ctx.lineDashOffset = -t / 40
      ctx.strokeStyle = c.arc
      ctx.lineWidth = 1.5
      for (const line of arcLines) {
        ctx.beginPath()
        path(line)
        ctx.stroke()
      }
      ctx.restore()

      for (const n of nodes) {
        const el = nodeRefs.current[n.id]
        if (!el) continue
        const xy = projection(n.coords)
        const onFront = d3.geoDistance(n.coords, center) < Math.PI / 2 - 0.08
        if (!xy || !onFront) { el.style.opacity = "0"; continue }
        el.style.opacity = "1"
        el.style.transform = `translate(${xy[0]}px, ${xy[1]}px) translate(-50%, -50%)`
      }
    }

    const resize = () => {
      width = wrap.clientWidth
      height = Math.round(width * aspect)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      projection.scale(Math.min(width, height) / 2.1).translate([width / 2, height / 2])
      render(performance.now())
    }

    const load = async () => {
      try {
        let res = await fetch(LAND_URL_LOCAL)
        if (!res.ok) res = await fetch(LAND_URL_REMOTE)
        if (!res.ok) throw new Error("land")
        const json = (await res.json()) as FeatureCollection<Geometry>
        if (cancelled) return
        land = json
        for (const f of json.features) for (const p of dotsForFeature(f, dotSpacing)) dots.push(p)
        setIsLoading(false)
        render(performance.now())
      } catch {
        if (!cancelled) { setError("No se pudo cargar el mapa"); setIsLoading(false) }
      }
    }

    const timer = d3.timer((elapsed) => {
      if (!visible) return
      if (autoRotate) {
        rotation[0] += rotationSpeed
        projection.rotate(rotation)
      }
      render(elapsed)
    })

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return
      autoRotate = false
      canvas.setPointerCapture(e.pointerId)
      const sx = e.clientX
      const sy = e.clientY
      const start: [number, number] = [rotation[0], rotation[1]]
      const move = (m: PointerEvent) => {
        rotation[0] = start[0] + (m.clientX - sx) * 0.4
        rotation[1] = Math.max(-60, Math.min(60, start[1] - (m.clientY - sy) * 0.4))
        projection.rotate(rotation)
      }
      const up = () => {
        canvas.removeEventListener("pointermove", move)
        canvas.removeEventListener("pointerup", up)
        canvas.removeEventListener("pointercancel", up)
        autoRotate = !reduced
      }
      canvas.addEventListener("pointermove", move)
      canvas.addEventListener("pointerup", up)
      canvas.addEventListener("pointercancel", up)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(wrap)
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    io.observe(wrap)
    canvas.addEventListener("pointerdown", onPointerDown)
    resize()
    load()

    return () => {
      cancelled = true
      timer.stop()
      ro.disconnect()
      io.disconnect()
      canvas.removeEventListener("pointerdown", onPointerDown)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aspect, paletteKey, geoKey, rotationSpeed, dotSpacing, interactive])

  return (
    <div ref={wrapRef} className={`relative w-full select-none ${className}`}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Globo con las rutas comerciales que conecta Valkor"
        className={`block w-full touch-pan-y ${interactive ? "cursor-grab active:cursor-grabbing" : ""}`}
        data-cursor="hover"
      />
      {nodes.map((n) => (
        <div
          key={n.id}
          ref={(el) => { nodeRefs.current[n.id] = el }}
          className="pointer-events-none absolute left-0 top-0 flex flex-col items-center opacity-0 transition-opacity duration-300"
        >
          <div
            className={
              n.emphasis
                ? "flex size-14 items-center justify-center rounded-full bg-gold text-black shadow-[0_0_40px_rgba(196,167,123,0.45)]"
                : "flex size-12 items-center justify-center rounded-full border border-gold/60 bg-black/80 text-gold backdrop-blur"
            }
          >
            {n.icon}
          </div>
          <span className="mt-2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">{n.label}</span>
        </div>
      ))}
      {isLoading && (
        <div className="absolute inset-0 grid place-items-center font-mono text-xs uppercase tracking-[0.2em] text-white/40">
          Cargando mapa…
        </div>
      )}
      {error && (
        <div className="absolute inset-0 grid place-items-center text-sm text-muted-foreground">{error}</div>
      )}
    </div>
  )
}
```

**Dónde va:** en el **Hero**, debajo del headline, recortado por abajo (solo se ve la mitad superior del globo, como en el mockup), con las tarjetas de métricas a los lados. Ver sección 5.2.

### 4.2 MicroSlats de React Bits (`components/ui/micro-slats.jsx`)

Campo de «persianas» WebGL (ogl) que ondulan como agua y reaccionan al cursor. Encaja con la metáfora de **la corriente**. Se integra **tal cual** (variante JavaScript + CSS), con dos ajustes: el nombre del archivo CSS importado y un archivo de tipos `.d.ts` para TypeScript.

**Recoloreado para Valkor** (el default es morado `#A855F7`; no usarlo):

| Prop | Valor Valkor | Por qué |
|---|---|---|
| `color` | `#3A2F1F` | Dorado muy oscuro: las persianas en reposo casi se funden con el negro |
| `glintColor` | `#C4A77B` | Las crestas y la estela del cursor brillan en el dorado del logo |
| `backgroundColor` | `#0A0A0A` | Fondo del sitio |
| `preset` | `"tide"` | Ola tranquila y elegante; `storm` es demasiado agresivo para la marca |
| `slatWidth` / `slatHeight` / `gap` | `8` / `22` / `3` | Más fino que el default; se lee como textura premium |
| `cursorStrength` / `cursorSize` / `trail` | `0.9` / `48` / `1.6` | La corriente que deja el cursor dura un poco más |
| `intro` | `true` | Se «enciende» al entrar en pantalla |

**Dónde va:**
1. **Principal:** fondo a sangre completa de la sección final **CTA / Contacto** («Cerremos el circuito»), con un degradado de `#0A0A0A` a transparente en el borde superior para que entre suave. El formulario va encima en una tarjeta `bg-black/70 backdrop-blur`.
2. **Opcional:** una franja de 160–200 px de alto con `preset="signal"` y `interactive={false}` como separador entre «Historia» y «Servicios», representando la corriente que pasa. Si afecta el rendimiento en móvil, quítala primero.

Cárgalo sin SSR y solo cuando esté cerca del viewport:

```tsx
// components/sections/cta-contacto.tsx
import dynamic from "next/dynamic"
const MicroSlats = dynamic(() => import("@/components/ui/micro-slats"), { ssr: false })

<div className="absolute inset-0 -z-10">
  <MicroSlats
    preset="tide"
    color="#3A2F1F"
    glintColor="#C4A77B"
    backgroundColor="#0A0A0A"
    slatWidth={8}
    slatHeight={22}
    gap={3}
    roundness={0.75}
    interactive
    cursorStrength={0.9}
    cursorSize={48}
    swirl={0}
    trail={1.6}
    lean={0}
    intro
  />
</div>
```

Si WebGL2 no está disponible, el componente no dibuja nada: deja el fondo `#0A0A0A` con un degradado radial dorado muy tenue como respaldo.

**`components/ui/micro-slats.css`**

```css
.micro-slats {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
```

**`components/ui/micro-slats.d.ts`** (TypeScript toma este archivo antes que el `.jsx`)

```ts
import type { CSSProperties, FC } from "react"

export interface MicroSlatsProps {
  preset?: "swell" | "tide" | "storm" | "signal"
  color?: string
  glintColor?: string
  backgroundColor?: string
  slatWidth?: number
  slatHeight?: number
  gap?: number
  roundness?: number
  scale?: number
  speed?: number
  direction?: number
  chop?: number
  stretch?: number
  glint?: number
  contrast?: number
  perspective?: number
  fog?: number
  interactive?: boolean
  cursorStrength?: number
  cursorSize?: number
  swirl?: number
  trail?: number
  lean?: number
  intro?: boolean
  introDuration?: number
  paused?: boolean
  className?: string
  style?: CSSProperties
}

declare const MicroSlats: FC<MicroSlatsProps>
export default MicroSlats
```

Verifica que `tsconfig.json` tenga `"allowJs": true` (create-next-app lo trae).

**`components/ui/micro-slats.jsx`** — fuente completa de React Bits. Único cambio: el import del CSS apunta a `./micro-slats.css`.

```jsx
'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle, RenderTarget, Texture } from 'ogl';

import './micro-slats.css';

const SWELL_PRESETS = {
  swell: {
    scale: 1.5,
    speed: 0.6,
    direction: 250,
    chop: 0.55,
    stretch: 0,
    glint: 0.7,
    contrast: 1.25,
    perspective: 0.55,
    fog: 0.55
  },
  tide: {
    scale: 1.3,
    speed: 0.5,
    direction: 262,
    chop: 0.2,
    stretch: 0.12,
    glint: 0.45,
    contrast: 1.1,
    perspective: 0.5,
    fog: 0.4
  },
  storm: {
    scale: 0.55,
    speed: 1.6,
    direction: 236,
    chop: 1,
    stretch: 0.3,
    glint: 1.3,
    contrast: 1.8,
    perspective: 0.8,
    fog: 0.35
  },
  signal: {
    scale: 0.85,
    speed: 1.2,
    direction: 180,
    chop: 0.6,
    stretch: 0.85,
    glint: 0.25,
    contrast: 1.2,
    perspective: 0,
    fog: 0
  }
};

const FLUID_SIZE = 96;
const PRESSURE_STEPS = 16;
const SPLAT_FORCE = 6900;
const SPLASH_JETS = 3;
const PIXEL_BUDGET = 4.5e6;

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const parseColor = (value, fallback) => {
  try {
    const ctx = document.createElement('canvas').getContext('2d');
    if (!ctx) return fallback;
    ctx.fillStyle = '#000000';
    ctx.fillStyle = value;
    const resolved = ctx.fillStyle;
    if (resolved.startsWith('#')) {
      const n = parseInt(resolved.slice(1), 16);
      return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, 1];
    }
    const parts = resolved.match(/[\d.]+/g);
    if (!parts || parts.length < 3) return fallback;
    return [Number(parts[0]) / 255, Number(parts[1]) / 255, Number(parts[2]) / 255, parts[3] ? Number(parts[3]) : 1];
  } catch {
    return fallback;
  }
};

const passVertex = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fluidVertex = `#version 300 es
in vec2 position;
uniform vec2 uTexel;
out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;
void main() {
  vUv = position * 0.5 + 0.5;
  vL = vUv - vec2(uTexel.x, 0.0);
  vR = vUv + vec2(uTexel.x, 0.0);
  vT = vUv + vec2(0.0, uTexel.y);
  vB = vUv - vec2(0.0, uTexel.y);
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fluidHead = `#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 fragColor;
`;

const splatFragment = `${fluidHead}
uniform sampler2D uTarget;
uniform float uAspect;
uniform vec2 uPoint;
uniform vec3 uValue;
uniform float uRadius;
void main() {
  vec2 offset = vUv - uPoint;
  offset.x *= uAspect;
  float falloff = exp(-dot(offset, offset) / uRadius);
  fragColor = vec4(texture(uTarget, vUv).xyz + uValue * falloff, 1.0);
}
`;

const curlFragment = `${fluidHead}
uniform sampler2D uVelocity;
void main() {
  float left = texture(uVelocity, vL).y;
  float right = texture(uVelocity, vR).y;
  float top = texture(uVelocity, vT).x;
  float bottom = texture(uVelocity, vB).x;
  fragColor = vec4(0.5 * (right - left - top + bottom), 0.0, 0.0, 1.0);
}
`;

const vorticityFragment = `${fluidHead}
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float uSwirl;
uniform float uDt;
void main() {
  float left = texture(uCurl, vL).x;
  float right = texture(uCurl, vR).x;
  float top = texture(uCurl, vT).x;
  float bottom = texture(uCurl, vB).x;
  float middle = texture(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(top) - abs(bottom), abs(right) - abs(left));
  force = force / (length(force) + 0.0001) * uSwirl * middle;
  force.y = -force.y;
  vec2 velocity = texture(uVelocity, vUv).xy + force * uDt;
  fragColor = vec4(clamp(velocity, -1000.0, 1000.0), 0.0, 1.0);
}
`;

const divergenceFragment = `${fluidHead}
uniform sampler2D uVelocity;
void main() {
  vec2 middle = texture(uVelocity, vUv).xy;
  float left = vL.x < 0.0 ? -middle.x : texture(uVelocity, vL).x;
  float right = vR.x > 1.0 ? -middle.x : texture(uVelocity, vR).x;
  float top = vT.y > 1.0 ? -middle.y : texture(uVelocity, vT).y;
  float bottom = vB.y < 0.0 ? -middle.y : texture(uVelocity, vB).y;
  fragColor = vec4(0.5 * (right - left + top - bottom), 0.0, 0.0, 1.0);
}
`;

const pressureFragment = `${fluidHead}
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main() {
  float left = texture(uPressure, vL).x;
  float right = texture(uPressure, vR).x;
  float top = texture(uPressure, vT).x;
  float bottom = texture(uPressure, vB).x;
  float divergence = texture(uDivergence, vUv).x;
  fragColor = vec4((left + right + top + bottom - divergence) * 0.25, 0.0, 0.0, 1.0);
}
`;

const projectFragment = `${fluidHead}
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main() {
  float left = texture(uPressure, vL).x;
  float right = texture(uPressure, vR).x;
  float top = texture(uPressure, vT).x;
  float bottom = texture(uPressure, vB).x;
  vec2 velocity = texture(uVelocity, vUv).xy - vec2(right - left, top - bottom);
  fragColor = vec4(velocity, 0.0, 1.0);
}
`;

const advectFragment = `${fluidHead}
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform float uDt;
uniform float uFade;
void main() {
  vec2 from = vUv - uDt * texture(uVelocity, vUv).xy * uTexel;
  fragColor = texture(uSource, from) / (1.0 + uFade * uDt);
}
`;

const scaleFragment = `${fluidHead}
uniform sampler2D uSource;
uniform float uValue;
void main() {
  fragColor = texture(uSource, vUv) * uValue;
}
`;

const fieldFragment = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec4 uGrid;
uniform vec2 uOrigin;
uniform vec2 uSlat;
uniform float uTime;
uniform float uScale;
uniform float uDirection;
uniform float uChop;
uniform float uStretch;
uniform float uGlint;
uniform float uContrast;
uniform float uPerspective;
uniform float uFog;
uniform float uIntro;
uniform sampler2D tVelocity;
uniform sampler2D tInk;
uniform vec2 uFluidTexel;
uniform float uFluid;
uniform float uInk;
uniform float uLean;
out vec4 fragColor;

const float TURN[4] = float[4](0.0, -0.95, 0.78, 1.62);
const float LENGTH[4] = float[4](2.6, 1.7, 1.12, 0.76);
const float HEIGHT[4] = float[4](1.0, 0.75, 0.5, 0.3);
const float SHIFT[4] = float[4](0.0, 2.3, 4.1, 1.1);

void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  float row = uGrid.y - 1.0 - cell.y;
  vec2 center = uOrigin + vec2(cell.x, row) * uGrid.zw + uSlat * 0.5;
  float v = clamp(center.y / uSize.y, 0.0, 1.0);

  vec2 flow = vec2(0.0);
  float ink = 0.0;
  if (uFluid > 0.5) {
    vec2 fluidUv = clamp(vec2(center.x / uSize.x, 1.0 - center.y / uSize.y), 0.0, 1.0);
    flow = texture(tVelocity, fluidUv).xy * uFluidTexel * uSize;
    ink = texture(tInk, fluidUv).x;
  }

  float horizon = mix(8.0, 0.5, uPerspective);
  float depth = (1.0 + horizon) / (v + horizon);
  vec2 world = vec2((center.x - uSize.x * 0.5) / uSize.y * depth, (depth - 1.0) * horizon * 2.2);
  world -= flow * 0.00018 * depth;
  world /= max(uScale, 0.05);

  float meander = 0.55 * sin(dot(world, vec2(0.23, 0.41)) * 0.9 + uTime * 0.13)
    + 0.3 * sin(dot(world, vec2(-0.37, 0.19)) * 1.4 - uTime * 0.09);

  float steep = uChop * 0.45;
  float height = 0.0;
  float total = 0.0;
  for (int i = 0; i < 4; i++) {
    float angle = uDirection + TURN[i];
    vec2 heading = vec2(cos(angle), sin(angle));
    float k = 6.2831853 / LENGTH[i];
    float omega = sqrt(9.81 * k) * 0.35;
    float theta = k * dot(world, heading) - omega * uTime + SHIFT[i] + meander * (0.6 + 0.3 * float(i));
    height += HEIGHT[i] * (cos(theta) + steep * cos(2.0 * theta));
    total += HEIGHT[i] * (1.0 + steep);
  }
  float level = clamp(0.5 + 0.5 * height / (total * 0.85), 0.0, 1.0);
  float crest = smoothstep(0.6, 1.0, level);
  float glint = crest * crest * uGlint;

  float haze = mix(1.0, 1.0 - uFog, pow(1.0 - v, 1.4));
  float light = (pow(level, uContrast) + glint * 0.8) * haze;
  float glow = 1.0 - exp(-max(ink, 0.0) * uInk * 1.6);
  light = 1.0 - (1.0 - clamp(light, 0.0, 1.0)) * (1.0 - glow);

  float front = uIntro * 1.35;
  float reveal = 1.0 - smoothstep(front - 0.35, front, v);
  float sweep = exp(-pow((v - front + 0.22) / 0.07, 2.0)) * (1.0 - uIntro);
  light = (light + sweep * 0.8) * reveal;
  light = max(light, 0.045 * reveal);
  float span = mix(1.0 - uStretch, 1.0, level) + glow * 0.3;
  span = clamp(span, 0.08, 1.0) * mix(0.1, 1.0, reveal);
  float tint = clamp(max(glint * 1.4, glow * 0.9) + sweep, 0.0, 1.0);
  float lean = clamp(flow.x / 1400.0, -1.0, 1.0) * uLean * reveal;

  fragColor = vec4(clamp(light, 0.0, 1.0), span, tint, 0.5 + 0.5 * lean);
}
`;

const slatFragment = `#version 300 es
precision highp float;
uniform sampler2D tField;
uniform vec2 uSize;
uniform float uDpr;
uniform vec4 uGrid;
uniform vec2 uOrigin;
uniform vec2 uSlat;
uniform float uRound;
uniform float uTilt;
uniform vec3 uColor;
uniform vec3 uGlintColor;
uniform vec4 uBackground;
out vec4 fragColor;

float pill(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr;
  vec2 local = p - uOrigin;
  vec2 cell = floor(local / uGrid.zw);
  vec4 background = vec4(uBackground.rgb * uBackground.a, uBackground.a);
  vec4 slat = vec4(0.0);
  int reach = uTilt > 0.0 ? 1 : 0;
  for (int dx = -1; dx <= 1; dx++) {
    if (abs(dx) > reach) continue;
    vec2 neighbour = cell + vec2(float(dx), 0.0);
    if (neighbour.x < 0.0 || neighbour.y < 0.0 || neighbour.x >= uGrid.x || neighbour.y >= uGrid.y) continue;
    vec4 field = texelFetch(tField, ivec2(int(neighbour.x), int(uGrid.y - 1.0 - neighbour.y)), 0);
    vec2 offset = local - neighbour * uGrid.zw - uSlat * 0.5;
    float angle = (field.a - 0.5) * 2.0 * uTilt;
    float c = cos(angle);
    float s = sin(angle);
    vec2 turned = vec2(c * offset.x + s * offset.y, c * offset.y - s * offset.x);
    vec2 halfSize = vec2(uSlat.x * 0.5, uSlat.y * 0.5 * field.g);
    float radius = uRound * min(halfSize.x, halfSize.y);
    float alpha = clamp(0.5 - pill(turned, halfSize, radius) * uDpr, 0.0, 1.0) * field.r;
    if (alpha > slat.a) slat = vec4(mix(uColor, uGlintColor, field.b) * alpha, alpha);
  }
  fragColor = slat + background * (1.0 - slat.a);
}
`;

const MicroSlats = ({
  preset = 'swell',
  color = '#A855F7',
  glintColor = '#ffffff',
  backgroundColor = '#000000',
  slatWidth = 10,
  slatHeight = 25,
  gap = 3,
  roundness = 0.75,
  scale,
  speed,
  direction,
  chop,
  stretch,
  glint,
  contrast,
  perspective,
  fog,
  interactive = true,
  cursorStrength = 1,
  cursorSize = 40,
  swirl = 0,
  trail = 1.4,
  lean = 0,
  intro = true,
  introDuration = 1.5,
  paused = false,
  className = '',
  style
}) => {
  const containerRef = useRef(null);
  const settingsRef = useRef(null);
  const wakeRef = useRef(null);

  const base = SWELL_PRESETS[preset] || SWELL_PRESETS.swell;
  const pick = (value, key) => (value === undefined || value === null ? base[key] : value);

  const colors = useMemo(
    () => ({
      color: parseColor(color, [0.66, 0.33, 0.97, 1]),
      glintColor: parseColor(glintColor, [1, 1, 1, 1]),
      backgroundColor: parseColor(backgroundColor, [0, 0, 0, 1])
    }),
    [color, glintColor, backgroundColor]
  );

  useEffect(() => {
    settingsRef.current = {
      ...colors,
      slatWidth,
      slatHeight,
      gap,
      roundness,
      scale: pick(scale, 'scale'),
      speed: pick(speed, 'speed'),
      direction: pick(direction, 'direction'),
      chop: pick(chop, 'chop'),
      stretch: pick(stretch, 'stretch'),
      glint: pick(glint, 'glint'),
      contrast: pick(contrast, 'contrast'),
      perspective: pick(perspective, 'perspective'),
      fog: pick(fog, 'fog'),
      interactive,
      cursorStrength,
      cursorSize,
      swirl,
      trail,
      lean,
      intro,
      introDuration,
      paused
    };
    wakeRef.current?.();
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const renderer = new Renderer({ alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
    const gl = renderer.gl;
    if (!renderer.isWebgl2) {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return undefined;
    }
    gl.clearColor(0, 0, 0, 0);
    const canvas = gl.canvas;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const geometry = new Triangle(gl);
    const blank = new Texture(gl);
    const floatTargets = !!(
      gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')
    );

    const dispose = target => {
      gl.deleteFramebuffer(target.buffer);
      gl.deleteTexture(target.texture.texture);
    };

    let fieldTarget = new RenderTarget(gl, {
      width: 1,
      height: 1,
      depth: false,
      minFilter: gl.NEAREST,
      magFilter: gl.NEAREST
    });

    const fieldUniforms = {
      uSize: { value: [1, 1] },
      uGrid: { value: [1, 1, 1, 1] },
      uOrigin: { value: [0, 0] },
      uSlat: { value: [1, 1] },
      uTime: { value: 0 },
      uScale: { value: 1 },
      uDirection: { value: 0 },
      uChop: { value: 0.5 },
      uStretch: { value: 0.3 },
      uGlint: { value: 1 },
      uContrast: { value: 1 },
      uPerspective: { value: 0.7 },
      uFog: { value: 0.5 },
      uIntro: { value: 0 },
      tVelocity: { value: blank },
      tInk: { value: blank },
      uFluidTexel: { value: [1, 1] },
      uFluid: { value: 0 },
      uInk: { value: 1 },
      uLean: { value: 0.5 }
    };
    const fieldMesh = new Mesh(gl, {
      geometry,
      program: new Program(gl, {
        vertex: passVertex,
        fragment: fieldFragment,
        uniforms: fieldUniforms,
        depthTest: false,
        depthWrite: false
      })
    });

    const slatUniforms = {
      tField: { value: fieldTarget.texture },
      uSize: { value: [1, 1] },
      uDpr: { value: 1 },
      uGrid: { value: [1, 1, 1, 1] },
      uOrigin: { value: [0, 0] },
      uSlat: { value: [1, 1] },
      uRound: { value: 1 },
      uTilt: { value: 0 },
      uColor: { value: [1, 1, 1] },
      uGlintColor: { value: [1, 1, 1] },
      uBackground: { value: [0, 0, 0, 1] }
    };
    const slatMesh = new Mesh(gl, {
      geometry,
      program: new Program(gl, {
        vertex: passVertex,
        fragment: slatFragment,
        uniforms: slatUniforms,
        depthTest: false,
        depthWrite: false
      })
    });

    const fluidTexel = { value: [1, 1] };
    const fluidPass = (fragment, uniforms) =>
      new Mesh(gl, {
        geometry,
        program: new Program(gl, {
          vertex: fluidVertex,
          fragment,
          uniforms: { uTexel: fluidTexel, ...uniforms },
          depthTest: false,
          depthWrite: false
        })
      });
    const splatPass = fluidPass(splatFragment, {
      uTarget: { value: blank },
      uAspect: { value: 1 },
      uPoint: { value: [0, 0] },
      uValue: { value: [0, 0, 0] },
      uRadius: { value: 0.01 }
    });
    const curlPass = fluidPass(curlFragment, { uVelocity: { value: blank } });
    const vorticityPass = fluidPass(vorticityFragment, {
      uVelocity: { value: blank },
      uCurl: { value: blank },
      uSwirl: { value: 20 },
      uDt: { value: 0.016 }
    });
    const divergencePass = fluidPass(divergenceFragment, { uVelocity: { value: blank } });
    const pressurePass = fluidPass(pressureFragment, { uPressure: { value: blank }, uDivergence: { value: blank } });
    const projectPass = fluidPass(projectFragment, { uPressure: { value: blank }, uVelocity: { value: blank } });
    const advectPass = fluidPass(advectFragment, {
      uVelocity: { value: blank },
      uSource: { value: blank },
      uDt: { value: 0.016 },
      uFade: { value: 1 }
    });
    const scalePass = fluidPass(scaleFragment, { uSource: { value: blank }, uValue: { value: 0 } });

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let width = 1;
    let height = 1;
    let raf = 0;
    let last = performance.now();
    let time = 0;
    let introClock = 0;
    let visible = true;
    let alive = true;
    let fluid = null;
    let fluidUntil = 0;
    let fluidDirty = false;
    let splashTurn = 0;
    const splats = [];
    const pointer = { x: 0, y: 0, tracked: false };

    const run = (mesh, target) => renderer.render({ scene: mesh, target, clear: false });

    const floatTarget = (w, h) =>
      new RenderTarget(gl, {
        width: w,
        height: h,
        depth: false,
        type: gl.HALF_FLOAT,
        format: gl.RGBA,
        internalFormat: gl.RGBA16F,
        minFilter: gl.LINEAR,
        magFilter: gl.LINEAR
      });

    const swapPair = (w, h) => ({
      read: floatTarget(w, h),
      write: floatTarget(w, h),
      swap() {
        const next = this.read;
        this.read = this.write;
        this.write = next;
      }
    });

    const disposeFluid = () => {
      if (!fluid) return;
      [fluid.velocity, fluid.ink, fluid.pressure].forEach(pair => {
        dispose(pair.read);
        dispose(pair.write);
      });
      dispose(fluid.divergence);
      dispose(fluid.curl);
      fluid = null;
    };

    const buildFluid = () => {
      if (!floatTargets) return;
      const aspect = width / height;
      const w = Math.max(8, Math.round(aspect >= 1 ? FLUID_SIZE * aspect : FLUID_SIZE));
      const h = Math.max(8, Math.round(aspect >= 1 ? FLUID_SIZE : FLUID_SIZE / aspect));
      if (fluid && fluid.width === w && fluid.height === h) return;
      disposeFluid();
      fluid = {
        width: w,
        height: h,
        velocity: swapPair(w, h),
        ink: swapPair(w, h),
        pressure: swapPair(w, h),
        divergence: floatTarget(w, h),
        curl: floatTarget(w, h)
      };
      fluidTexel.value = [1 / w, 1 / h];
    };

    let resizePending = false;
    const applyResize = () => {
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      renderer.dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(PIXEL_BUDGET / (width * height)));
      renderer.setSize(width, height);
      buildFluid();
    };

    const resize = () => {
      resizePending = true;
      start();
    };

    const layout = s => {
      const slatW = clamp(s.slatWidth, 1, 64);
      const slatH = clamp(s.slatHeight, 2, 240);
      const gapSize = clamp(s.gap, 0, 64);
      const pitchX = slatW + gapSize;
      const pitchY = slatH + gapSize;
      const cols = Math.min(2048, Math.ceil((width + gapSize) / pitchX) + 1);
      const rows = Math.min(2048, Math.ceil((height + gapSize) / pitchY) + 1);
      const originX = (width - (cols * pitchX - gapSize)) / 2;
      const originY = (height - (rows * pitchY - gapSize)) / 2;
      if (fieldTarget.width !== cols || fieldTarget.height !== rows) {
        dispose(fieldTarget);
        fieldTarget = new RenderTarget(gl, {
          width: cols,
          height: rows,
          depth: false,
          minFilter: gl.NEAREST,
          magFilter: gl.NEAREST
        });
        slatUniforms.tField.value = fieldTarget.texture;
      }
      const tilt = Math.min(0.42, Math.asin(clamp((pitchX * 1.5 - slatW * 0.5) / (slatH * 0.5), 0, 1)));
      return { slatW, slatH, tilt, grid: [cols, rows, pitchX, pitchY], origin: [originX, originY] };
    };

    const splat = (pair, point, value, radius) => {
      const u = splatPass.program.uniforms;
      u.uTarget.value = pair.read.texture;
      u.uAspect.value = width / height;
      u.uPoint.value = point;
      u.uValue.value = value;
      u.uRadius.value = radius;
      run(splatPass, pair.write);
      pair.swap();
    };

    const stepFluid = (f, dt, s) => {
      if (s.swirl > 0) {
        curlPass.program.uniforms.uVelocity.value = f.velocity.read.texture;
        run(curlPass, f.curl);

        const vorticity = vorticityPass.program.uniforms;
        vorticity.uVelocity.value = f.velocity.read.texture;
        vorticity.uCurl.value = f.curl.texture;
        vorticity.uSwirl.value = clamp(s.swirl, 0, 2) * 40;
        vorticity.uDt.value = dt;
        run(vorticityPass, f.velocity.write);
        f.velocity.swap();
      }

      divergencePass.program.uniforms.uVelocity.value = f.velocity.read.texture;
      run(divergencePass, f.divergence);

      scalePass.program.uniforms.uSource.value = f.pressure.read.texture;
      scalePass.program.uniforms.uValue.value = 0.8;
      run(scalePass, f.pressure.write);
      f.pressure.swap();

      pressurePass.program.uniforms.uDivergence.value = f.divergence.texture;
      for (let i = 0; i < PRESSURE_STEPS; i++) {
        pressurePass.program.uniforms.uPressure.value = f.pressure.read.texture;
        run(pressurePass, f.pressure.write);
        f.pressure.swap();
      }

      projectPass.program.uniforms.uPressure.value = f.pressure.read.texture;
      projectPass.program.uniforms.uVelocity.value = f.velocity.read.texture;
      run(projectPass, f.velocity.write);
      f.velocity.swap();

      const fade = 1 / clamp(s.trail, 0.1, 10);
      const advect = advectPass.program.uniforms;
      advect.uDt.value = dt;
      advect.uVelocity.value = f.velocity.read.texture;
      advect.uSource.value = f.velocity.read.texture;
      advect.uFade.value = fade * 1.4;
      run(advectPass, f.velocity.write);
      f.velocity.swap();

      advect.uVelocity.value = f.velocity.read.texture;
      advect.uSource.value = f.ink.read.texture;
      advect.uFade.value = fade;
      run(advectPass, f.ink.write);
      f.ink.swap();
    };

    const clearFluid = f => {
      scalePass.program.uniforms.uValue.value = 0;
      [f.velocity, f.ink, f.pressure].forEach(pair => {
        scalePass.program.uniforms.uSource.value = pair.read.texture;
        run(scalePass, pair.write);
        pair.swap();
      });
    };

    const frame = now => {
      raf = 0;
      if (resizePending) {
        resizePending = false;
        applyResize();
      }
      if (!alive) return;
      const s = settingsRef.current;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      if (!s) return;

      if (!s.paused && !reducedMotion) time += dt * s.speed;
      introClock = s.intro && !reducedMotion ? introClock + dt / Math.max(0.2, s.introDuration) : 1;
      const introLinear = Math.min(introClock, 1);
      const introEase =
        introLinear < 0.5 ? 4 * introLinear * introLinear * introLinear : 1 - Math.pow(-2 * introLinear + 2, 3) / 2;

      if (fluid && splats.length) {
        const radius = Math.pow(clamp(s.cursorSize, 4, 600) / height, 2) * 0.35;
        const aspect = width / height;
        for (const [u, v, du, dv, turn] of splats) {
          if (turn === null) {
            splat(fluid.velocity, [u, v], [du * SPLAT_FORCE, dv * SPLAT_FORCE, 0], radius);
            splat(fluid.ink, [u, v], [0.13, 0, 0], radius);
            continue;
          }
          const jet = radius * 0.55;
          const reach = Math.sqrt(jet * 0.5) * 1.9;
          const push = SPLAT_FORCE * 0.08;
          for (let i = 0; i < SPLASH_JETS; i++) {
            const angle = turn + (i / SPLASH_JETS) * Math.PI * 2;
            const dx = Math.cos(angle);
            const dy = Math.sin(angle);
            const point = [u + (dx * reach) / aspect, v + dy * reach];
            const spin = [(dx - dy) * Math.SQRT1_2 * push, (dy + dx) * Math.SQRT1_2 * push, 0];
            splat(fluid.velocity, point, spin, jet);
            splat(fluid.ink, point, [0.75, 0, 0], jet);
          }
          splat(fluid.ink, [u, v], [0.45, 0, 0], radius);
        }
        splats.length = 0;
        fluidDirty = true;
      }
      const fluidActive = fluid !== null && now < fluidUntil;
      if (fluid) {
        if (fluidActive) stepFluid(fluid, Math.min(Math.max(dt, 1 / 240), 1 / 30), s);
        else if (fluidDirty) {
          clearFluid(fluid);
          fluidDirty = false;
        }
      }

      const grid = layout(s);

      fieldUniforms.uSize.value = [width, height];
      fieldUniforms.uGrid.value = grid.grid;
      fieldUniforms.uOrigin.value = grid.origin;
      fieldUniforms.uSlat.value = [grid.slatW, grid.slatH];
      fieldUniforms.uTime.value = time;
      fieldUniforms.uScale.value = s.scale;
      fieldUniforms.uDirection.value = (s.direction * Math.PI) / 180;
      fieldUniforms.uChop.value = clamp(s.chop, 0, 1.5);
      fieldUniforms.uStretch.value = clamp(s.stretch, 0, 0.95);
      fieldUniforms.uGlint.value = Math.max(0, s.glint);
      fieldUniforms.uContrast.value = clamp(s.contrast, 0.2, 4);
      fieldUniforms.uPerspective.value = clamp(s.perspective, 0, 1);
      fieldUniforms.uFog.value = clamp(s.fog, 0, 1);
      fieldUniforms.uIntro.value = introEase;
      fieldUniforms.uFluid.value = fluidActive ? 1 : 0;
      fieldUniforms.tVelocity.value = fluid ? fluid.velocity.read.texture : blank;
      fieldUniforms.tInk.value = fluid ? fluid.ink.read.texture : blank;
      fieldUniforms.uFluidTexel.value = fluidTexel.value;
      fieldUniforms.uInk.value = clamp(s.cursorStrength, 0, 3);
      fieldUniforms.uLean.value = clamp(s.lean, 0, 1);
      renderer.render({ scene: fieldMesh, target: fieldTarget });

      slatUniforms.uSize.value = [width, height];
      slatUniforms.uDpr.value = renderer.dpr;
      slatUniforms.uGrid.value = grid.grid;
      slatUniforms.uOrigin.value = grid.origin;
      slatUniforms.uSlat.value = [grid.slatW, grid.slatH];
      slatUniforms.uRound.value = clamp(s.roundness, 0, 1);
      slatUniforms.uTilt.value = fluidActive && s.lean > 0 ? grid.tilt : 0;
      slatUniforms.uColor.value = s.color.slice(0, 3);
      slatUniforms.uGlintColor.value = s.glintColor.slice(0, 3);
      slatUniforms.uBackground.value = s.backgroundColor;
      renderer.render({ scene: slatMesh });

      const moving = (!s.paused && !reducedMotion && s.speed !== 0) || introClock < 1;
      if (visible && (moving || fluidActive || fluidDirty)) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (raf || !visible || !alive) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const locate = e => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      return { x, y, u: x / w, v: 1 - y / h, h, inside: x >= 0 && y >= 0 && x <= w && y <= h };
    };

    const queue = (u, v, du, dv, turn) => {
      if (splats.length > 32) splats.shift();
      splats.push([u, v, du, dv, turn]);
      const s = settingsRef.current;
      fluidUntil = performance.now() + Math.max(1.5, (s ? s.trail : 1.4) * 5) * 1000;
      start();
    };

    const onPointerMove = e => {
      const s = settingsRef.current;
      const spot = locate(e);
      if (!fluid || !s || !s.interactive || reducedMotion || !spot.inside) {
        pointer.tracked = false;
        return;
      }
      if (pointer.tracked && (spot.x !== pointer.x || spot.y !== pointer.y)) {
        queue(spot.u, spot.v, (spot.x - pointer.x) / spot.h, (pointer.y - spot.y) / spot.h, null);
      }
      pointer.x = spot.x;
      pointer.y = spot.y;
      pointer.tracked = true;
    };

    const onPointerDown = e => {
      const s = settingsRef.current;
      const spot = locate(e);
      if (!fluid || !s || !s.interactive || reducedMotion || !spot.inside) return;
      splashTurn += 2.39996;
      queue(spot.u, spot.v, 0, 0, splashTurn);
    };

    const onPointerLeave = () => {
      pointer.tracked = false;
    };

    const onPointerOut = e => {
      if (!e.relatedTarget) onPointerLeave();
    };

    const onVisibility = () => {
      if (!document.hidden) start();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerout', onPointerOut, { passive: true });
    window.addEventListener('blur', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    intersectionObserver.observe(container);

    wakeRef.current = start;
    resize();

    return () => {
      alive = false;
      visible = false;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerout', onPointerOut);
      window.removeEventListener('blur', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      wakeRef.current = null;
      disposeFluid();
      dispose(fieldTarget);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    };
  }, []);

  return <div ref={containerRef} className={`micro-slats ${className}`.trim()} style={style} />;
};

export default MicroSlats;
```

---

## 5. La página, sección por sección

Una sola página (`app/page.tsx`) con anclas. Orden:

| # | Sección | Ancla | Fondo | Efecto protagonista |
|---|---|---|---|---|
| 5.1 | Navbar + mega-menú | — | Blanco | Mega-menú oscuro desplegable |
| 5.2 | Hero | `#inicio` | Negro | Globo punteado con rutas y nodos |
| 5.3 | Historia: dos personas que se necesitan | `#historia` | Negro | Texto que se revela por líneas (scroll) |
| 5.4 | Servicios | `#servicios` | `#0A0A0A` | Tarjetas con borde que se ilumina en dorado |
| 5.5 | Cómo trabajamos | `#proceso` | Negro | Línea de «corriente» dorada que se llena con el scroll |
| 5.6 | Industrias | `#industrias` | `#0A0A0A` | Tarjeta activa + tarjetas «próximamente» |
| 5.7 | Misión, visión y valores | `#nosotros` | Negro | Cambio de palabra en el titular |
| 5.8 | CTA y contacto | `#contacto` | MicroSlats | Persianas doradas interactivas |
| 5.9 | Footer | — | Negro | Reloj y tipo de cambio repetidos |

Todo el copy vive en `content/es.ts` (un objeto tipado por sección). No lo escribas directo en los componentes.

### 5.1 Navbar y mega-menú

**Navbar** (sticky, 64 px, `bg-white/90 backdrop-blur`, texto negro, borde inferior `#E5E1DA` al hacer scroll):

- **Izquierda:** logo (wordmark original). Enlace a `#inicio`.
- **Centro:** `Servicios +` · `Industrias +` · `Nosotros +` · `Cómo trabajamos` · `Contacto`. Los que llevan `+` abren el mega-menú (el `+` rota 45° al abrir, como en el mockup).
- **Derecha (en este orden):** `FxTicker` (≥ xl) · `NavClock` (≥ lg) · selector de idioma `ES / EN` · botón **«Iniciar una conexión»** (negro, texto blanco; hover: fondo dorado, texto negro).
- Se elimina «Login», «Try it now» y el botón azul del mockup.
- Al bajar más de 120 px la navbar se compacta a 56 px; al subir reaparece si estaba oculta (patrón hide-on-scroll de 21st.dev).
- **Móvil (< lg):** logo + botón de menú (icono `List` de Phosphor) que abre un `Sheet` de shadcn a pantalla completa, fondo negro, con los enlaces, el reloj, el tipo de cambio y el CTA.

**Mega-menú** (inspirado en el mockup, adaptado a Valkor). Panel oscuro `bg-surface` a todo lo ancho bajo la navbar, con separadores verticales `line`, entra con GSAP (clip-path de arriba hacia abajo, 0.45 s). Cierra con «Cerrar», `Esc` o clic fuera.

| Columna 1 · Servicios | Columna 2 · Industrias | Columna 3 · Nosotros | Destacado |
|---|---|---|---|
| Conexiones internacionales | Minería y metales | Nuestra historia | Imagen (Unsplash: mina a cielo abierto, puerto o metal fundido; verifica que la URL cargue) |
| Mercadotecnia | Nuevos sectores (próximamente) | Misión y visión | Tarjeta: **«¿Compras o vendes?»** «Cuéntanos qué necesitas y te presentamos a tu contraparte.» Botón: «Iniciar una conexión» |
| Desarrollo | | Valores | |
| Impulsora | | Cómo trabajamos | |
| Representación de compradores y vendedores | | | |
| *Próximamente:* Regularización fiscal · Jurídico | | | |

Pie del mega-menú: correo de contacto **[PENDIENTE]** a la izquierda, «© 2026 Valkor» a la derecha, en Geist Mono 11 px.

Configura `next.config` con `images.remotePatterns` para `images.unsplash.com`.

### 5.2 Hero

- **Eyebrow** (Geist Mono, dorado): `INTERMEDIARIO COMERCIAL INTERNACIONAL`
- **H1:** «Connecting to empower» (centrado, blanco, como en el mockup). Entrada: palabras que suben con stagger (estilo SplitText / BlurText de React Bits, recoloreado).
- **Subtítulo** (máx. 2 líneas, `muted`): «Conectamos a quien produce con quien lo necesita, en distintos países. Negociamos el mejor precio para los dos y cerramos tratos que impulsan negocios y ciudades.»
- **CTAs:** primario «Iniciar una conexión» (blanco con texto negro; hover dorado) → `#contacto`. Secundario «Cómo trabajamos» (borde `line`, texto blanco, icono `ArrowDown`) → `#proceso`.
- **Globo:** `RotatingEarth` ancho ~1100 px máx., centrado, montado ~120 px bajo los CTAs y **recortado por abajo** (contenedor con `overflow-hidden` y altura ~55 % del globo) para que se vea solo el hemisferio superior, como en el mockup. Un degradado de negro a transparente en el borde inferior.
- **Nodos y rutas (ilustrativos, [PENDIENTE] confirmar rutas prioritarias con los socios):**

```tsx
import { Mountains, Factory, Anchor, Buildings } from "@phosphor-icons/react"

const nodes: GlobeNode[] = [
  { id: "zac", label: "Zacatecas · MX", coords: [-102.58, 22.77], icon: <Mountains size={22} weight="duotone" />, emphasis: true },
  { id: "sha", label: "Shanghái · CN", coords: [121.47, 31.23], icon: <Factory size={20} /> },
  { id: "tyo", label: "Tokio · JP", coords: [139.69, 35.69], icon: <Buildings size={20} /> },
  { id: "hou", label: "Houston · US", coords: [-95.37, 29.76], icon: <Anchor size={20} /> },
  { id: "rtm", label: "Róterdam · NL", coords: [4.48, 51.92], icon: <Anchor size={20} /> },
]
const arcs: GlobeArc[] = [
  { from: "zac", to: "sha" }, { from: "zac", to: "tyo" }, { from: "zac", to: "hou" }, { from: "zac", to: "rtm" },
]
```

- **Tarjetas de «métricas»** sobre el globo (izquierda y derecha, como en el mockup): borde punteado dorado, **brackets** en las 4 esquinas, texto dorado grande + línea secundaria blanca. **No inventes cifras.** Hasta que existan datos reales, usa afirmaciones verificables:
  - Izquierda: **«2 partes, 1 trato»** / «Negociamos para que los dos salgan ganando.»
  - Derecha: **«De origen a destino»** / «Acompañamos cada trato hasta la entrega.»
  - `// TODO [PENDIENTE] reemplazar por cifras reales (tratos cerrados, países, toneladas) cuando existan.`
- Animación: las tarjetas entran con fade + 16 px al hacer scroll (ScrollTrigger, `start: "top 80%"`); el globo hace un ligero parallax (`yPercent: -10`, `scrub`).

### 5.3 Historia: dos personas que se necesitan

Narrativa corta en tres tiempos, tomada de la lexis de marca. Layout: titular grande a la izquierda (sticky en desktop), tres bloques a la derecha que se revelan uno a uno con el scroll (texto que pasa de `white/20` a `white` palabra por palabra; referencia: «text reveal on scroll» de skiper ui / ScrollReveal de React Bits).

- **Eyebrow:** `NUESTRA HISTORIA`
- **H2:** «Detrás de cada tonelada hay personas.»
- **01 · Dos personas que se necesitan.** «En Zacatecas, una familia lleva tres generaciones sacando de la tierra un mineral que el mundo necesita. En Shanghái, una fábrica se va a detener si no lo consigue. Cada una tiene lo que a la otra le falta, y ninguna puede llegar sola.»
- **02 · La conexión.** «Valkor las encuentra, entiende lo que cada una necesita, negocia con respeto por las dos y cierra el trato.»
- **03 · La corriente.** «Cuando la conexión se cierra, pasa la corriente: la mina contrata, la fábrica no se detiene y dos ciudades que nunca se van a conocer empiezan a crecer gracias a la otra.»
- **Cierre** (centrado, grande): «No movemos toneladas: movemos el futuro de las personas que están detrás de cada una.»
- Nota pequeña: «Personajes ilustrativos.»

(Opcional: franja MicroSlats `preset="signal"` como separador después de esta sección; ver 4.2.)

### 5.4 Servicios

- **Eyebrow:** `SERVICIOS` · **H2:** «Todo lo que un trato necesita para cerrarse.»
- Grid 3 columnas (desktop), 1 (móvil). Tarjeta: `bg-surface`, borde `line`, icono Phosphor en dorado (`weight="light"`, 32 px), título, 1–2 líneas. Hover: el borde se ilumina en dorado siguiendo el cursor (spotlight card; referencias en 21st.dev / React Bits «SpotlightCard»).
- Textos a validar por los socios **[PENDIENTE]**:

| Icono (Phosphor) | Servicio | Descripción |
|---|---|---|
| `GlobeHemisphereWest` | Conexiones internacionales | Encontramos al comprador o proveedor que necesitas en otro país y te lo presentamos. |
| `Handshake` | Representación de compradores y vendedores | Negociamos en tu nombre el mejor precio y las mejores condiciones, hasta cerrar. |
| `Lightning` | Impulsora | Aceleramos negocios con potencial para que lleguen a mercados más grandes. |
| `TrendUp` | Desarrollo | Preparamos a productores y proveedores para cumplir lo que piden los compradores internacionales. |
| `Megaphone` | Mercadotecnia | Presentamos tu producto con la seriedad que exigen los mercados globales. |
| `Receipt` + `Scales` | Regularización fiscal y jurídico | **Próximamente.** Tarjeta atenuada con etiqueta Geist Mono `PRÓXIMAMENTE`. |

### 5.5 Cómo trabajamos

- **Eyebrow:** `CÓMO TRABAJAMOS` · **H2:** «Cerramos el circuito, paso por paso.»
- Cinco pasos en vertical, con una **línea dorada a la izquierda que se llena con el scroll** (ScrollTrigger `scrub`, `scaleY` de 0 a 1 con `transform-origin: top`): es la corriente que recorre el proceso. Cada número se «enciende» (de `line` a dorado) cuando la línea lo alcanza.

| # | Paso | Texto |
|---|---|---|
| 01 | Encontrar | Buscamos a la contraparte correcta en el país correcto. |
| 02 | Verificar | Revisamos origen, licencias y contrapartes antes de comprometer a nadie. |
| 03 | Negociar | Negociamos con firmeza y respeto el mejor precio para las dos partes. |
| 04 | Cerrar | Cerramos tratos que cumplen lo que prometen. |
| 05 | Acompañar | Seguimos ahí hasta la entrega, y después. |

### 5.6 Industrias

- **Eyebrow:** `INDUSTRIAS` · **H2:** «Empezamos por lo que mejor conocemos.»
- **Tarjeta grande activa:** «Minería y metales» con imagen de fondo (Unsplash, tratada en blanco y negro con un overlay dorado al 15 %) y texto: «Nuestro primer sector. Conectamos productores con compradores industriales en otros países.»
- **Tarjeta secundaria:** «Cualquier producto con ventaja de origen» / «Lo que un país produce y otro necesita. Próximamente, nuevos sectores.» con etiqueta `PRÓXIMAMENTE`.

### 5.7 Misión, visión y valores

- **Eyebrow:** `NOSOTROS` · **H2** con palabra rotativa (estilo RotatingText de React Bits, la palabra cambiante en dorado): «Conexión que **impulsa / acelera / enciende**.»
- **Misión** (columna izquierda): «Buscamos a las personas que se necesitan y todavía no se conocen. Escuchamos a cada una, negociamos con firmeza y respeto el mejor precio para las dos, y cerramos tratos que cumplen lo que prometen. Hacemos que cada conexión se convierta en impulso para sus negocios, sus familias y sus ciudades.»
- **Visión** (columna derecha): «Soñamos con un mundo donde ningún productor se quede con su esfuerzo guardado y ningún comprador se quede sin lo que necesita. Queremos ser la red humana de conexiones comerciales más confiable del mundo.»
- **Valores**: lista numerada a todo lo ancho, una fila por valor, separadas por `line`; el nombre en grande a la izquierda y la frase a la derecha. Hover: la fila se ilumina con un barrido dorado sutil.

| Valor | Frase |
|---|---|
| Integridad | Si un trato no se puede contar con orgullo, no lo cerramos. |
| Palabra | Nuestra palabra es lo más valioso que tenemos. Si se rompe, se rompe la conexión. |
| Impulso mutuo | Una conexión solo vale si los dos salen más fuertes. |
| De origen a destino | Detrás de cada tonelada hay una familia que la produjo y otra que la espera. |
| Corriente continua | Una conexión no termina con una firma: termina cuando la promesa se cumple. |

(Textos de misión, visión y valores: borrador v1.2 de la lexis, **[PENDIENTE]** aprobación final de los socios.)

### 5.8 CTA y contacto

- Sección a sangre completa, `min-h-[90vh]`, con **MicroSlats** de fondo (ver 4.2).
- **H2** (grande, centrado): «Cerremos el circuito.»
- **Texto:** «Cuéntanos qué produces o qué necesitas. Te presentamos a tu contraparte.»
- **Formulario** en tarjeta `bg-black/70 backdrop-blur border-line`: Nombre · Empresa · País · ¿Compras o vendes? (Select: Compro / Vendo / Ambos) · Producto o material · Mensaje · botón «Enviar» (dorado, texto negro).
- Envío con **Server Action** y validación con `zod`. El destino del correo (Resend u otro) queda como `// TODO [PENDIENTE]`; mientras tanto, registra en consola del servidor y muestra estado de éxito.
- Debajo: correo y WhatsApp **[PENDIENTE]**.

### 5.9 Footer

Fondo negro, borde superior `line`. Cuatro columnas: logo + frase «Conexión que impulsa.» · Servicios · Nosotros · Contacto. Franja inferior en Geist Mono 11 px: `© 2026 Valkor` · reloj CDMX · USD/MXN · JPY/MXN · atribución de la fuente del tipo de cambio.

---

## 6. Referencias de UI (cómo usarlas)

Consulta estos sitios y **adapta**, no copies a ciegas. Instala con el CLI de shadcn cuando el componente lo permita (`npx shadcn@latest add <url>`), para que caiga en `components/ui`.

| Fuente | Qué tomar | Dónde |
|---|---|---|
| [reactbits.dev](https://reactbits.dev) | MicroSlats (ya incluido), SplitText o BlurText, ScrollReveal, RotatingText, SpotlightCard, CountUp (para cuando haya cifras) | Hero, Historia, Servicios, Nosotros |
| [21st.dev](https://21st.dev) | Navbar con mega-menú, hide-on-scroll, botones, formularios | Navbar, Contacto |
| [skiper-ui.com](https://skiper-ui.com) | Text reveal on scroll, transiciones de enlaces, detalles de cursor | Historia, navegación, cursor |

Reglas al integrar cualquiera:
1. Recolorea a la paleta de Valkor (nada de morado, azul o naranja).
2. Iconos: reemplaza lucide-react por su equivalente de Phosphor.
3. Si el componente usa Framer Motion y la sección ya usa GSAP, prefiere GSAP para no cargar dos motores de animación en la misma vista. Si un componente de referencia solo existe con `motion`, se acepta instalarlo, pero en pocas piezas.
4. Nada de efectos que compitan entre sí: un protagonista por sección.

---

## 7. Accesibilidad, rendimiento y SEO

- `prefers-reduced-motion`: sin Lenis, sin cursor personalizado, globo sin auto-rotación, MicroSlats estático, textos sin animación de entrada.
- Contraste AA en todo el texto; dorado solo sobre oscuro para texto pequeño.
- Navegación completa con teclado; el mega-menú atrapa el foco y cierra con `Esc`; `:focus-visible` con anillo dorado.
- Globo y MicroSlats: `dynamic(..., { ssr: false })`, montados solo cuando están cerca del viewport; ambos se pausan fuera de pantalla.
- Objetivo Lighthouse móvil: Performance ≥ 85, Accessibility ≥ 95, SEO 100.
- Metadata: título «Valkor · Connecting to empower», descripción con el subtítulo del hero, Open Graph con el logo sobre negro, `lang="es"`, favicon con el monograma.
- Idioma: v1 en español con todo el copy en `content/es.ts`. El selector `ES / EN` queda visible; la versión en inglés es una siguiente fase (`content/en.ts`, misma forma).

---

## 8. Criterios de aceptación

- [ ] `npm run build` sin errores de TypeScript ni de ESLint.
- [ ] La paleta usa solo negro, blanco, grises neutros y el dorado `#C4A77B` (y sus variantes). No queda naranja, azul ni morado.
- [ ] El logo es el archivo original; no hay un logo recreado.
- [ ] Geist en textos, Geist Mono en etiquetas, cifras, reloj y tipo de cambio.
- [ ] Todos los iconos son de Phosphor.
- [ ] Lenis activo y sincronizado con ScrollTrigger; las anclas del menú hacen scroll suave con offset de la navbar.
- [ ] Cursor personalizado suave en desktop; cursor nativo en táctil y con movimiento reducido.
- [ ] Reloj CDMX en la navbar (derecha) con segundos y tooltip con Shanghái, Tokio y Nueva York; sin errores de hidratación.
- [ ] USD/MXN y JPY/MXN visibles, desde `/api/fx` con caché de 1 h, refresco cada 15 min en cliente, fallback a ExchangeRate-API y a `localStorage`; tooltip con fuente y fecha.
- [ ] Globo dorado con rutas punteadas animadas y nodos; arrastrable con mouse y dedo; no secuestra la rueda del mouse.
- [ ] MicroSlats en dorado como fondo del CTA; no hay morado del default.
- [ ] Ninguna cifra, cliente o testimonio inventado; todos los pendientes marcados con `TODO [PENDIENTE]`.
- [ ] Responsive revisado en 375, 768, 1280 y 1920 px.

---

## 9. Pendientes para los socios

- Confirmar «Connecting to empower» como headline.
- Versión positiva del logo (negro sobre blanco) para la navbar blanca, en SVG.
- Rutas comerciales prioritarias para los nodos del globo.
- Textos finales de servicios, misión, visión y valores.
- Correo, WhatsApp y destino del formulario.
- Cifras reales para las tarjetas del hero cuando existan.
- ¿Usar el FIX de Banxico (requiere token) en lugar de la referencia del BCE?
