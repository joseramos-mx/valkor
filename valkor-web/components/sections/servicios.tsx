"use client"

import { useRef, type ComponentType } from "react"
import {
  GlobeHemisphereWest,
  Handshake,
  Lightning,
  Megaphone,
  Receipt,
  Scales,
  TrendUp,
  type IconProps,
} from "@phosphor-icons/react"
import es from "@/content/es"
import { useReveal } from "@/lib/motion"
import { cn } from "@/lib/utils"

const t = es.servicios

const ICONS: Record<string, ComponentType<IconProps>[]> = {
  globe: [GlobeHemisphereWest],
  handshake: [Handshake],
  lightning: [Lightning],
  trend: [TrendUp],
  megaphone: [Megaphone],
  legal: [Receipt, Scales],
}

// Spotlight: el borde se ilumina en dorado siguiendo el cursor (estilos en globals.css)
const track = (e: React.PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
}

export function Servicios() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  return (
    <section id="servicios" ref={root} className="bg-background py-28 text-white sm:py-36">
      <div className="mx-auto max-w-[1280px] px-6">
        <h2 data-reveal className="h2 max-w-2xl">{t.title}</h2>

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((s, i) => {
            const icons = ICONS[s.icon] ?? []
            const soon = "soon" in s && s.soon
            return (
              <li
                key={s.title}
                data-reveal
                data-reveal-delay={(i % 3) * 0.08}
                onPointerMove={soon ? undefined : track}
                className={cn(
                  "flex min-h-64 flex-col rounded-md border border-line bg-surface p-7 transition-colors",
                  soon ? "opacity-55" : "spotlight hover:bg-surface-2",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="flex gap-2 text-gold">
                    {icons.map((Icon, k) => <Icon key={k} size={32} weight="light" />)}
                  </span>
                  {soon && (
                    <span className="rounded-sm border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                      {t.soon}
                    </span>
                  )}
                </div>
                <h3 className="mt-auto pt-10 text-xl tracking-tight">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
