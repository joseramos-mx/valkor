"use client"

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import es from "@/content/es"
import { MOTION, useReveal } from "@/lib/motion"

const t = es.proceso

export function Proceso() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      // La corriente: línea dorada que se llena con el scroll; cada número se enciende al alcanzarlo.
      mm.add(MOTION, () => {
        gsap.fromTo(
          "[data-current]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-steps]", start: "top 60%", end: "bottom 60%", scrub: true },
          },
        )
        gsap.utils.toArray<HTMLElement>("[data-step-num]").forEach((n) => {
          gsap.to(n, {
            color: "#C4A77B",
            borderColor: "#C4A77B",
            backgroundColor: "#151414",
            boxShadow: "0 0 24px rgba(196,167,123,0.35)",
            duration: 0.3,
            scrollTrigger: { trigger: n, start: "center 60%", toggleActions: "play none none reverse" },
          })
        })
      })
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-current]", { scaleY: 1 })
        gsap.set("[data-step-num]", { color: "#C4A77B", borderColor: "#C4A77B" })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section id="proceso" ref={root} className="bg-ink py-28 text-white sm:py-36">
      <div className="mx-auto grid max-w-[1280px] gap-16 px-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 data-reveal className="h2 max-w-md">{t.title}</h2>
        </div>

        <ol data-steps className="relative">
          {/* riel + corriente */}
          <span aria-hidden className="absolute bottom-6 left-[23px] top-6 w-px bg-line" />
          <span
            aria-hidden
            data-current
            className="absolute bottom-6 left-[23px] top-6 w-px origin-top bg-gold shadow-[0_0_12px_rgba(196,167,123,0.6)]"
          />
          {t.steps.map((s) => (
            <li key={s.n} className="relative flex gap-8 pb-16 last:pb-0">
              <span
                data-step-num
                className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-line bg-ink font-mono text-sm tabular-nums text-white/40"
              >
                {s.n}
              </span>
              <div data-reveal className="pt-2">
                <h3 className="text-2xl tracking-tight sm:text-3xl">{s.title}</h3>
                <p className="mt-3 max-w-md text-base text-muted-foreground sm:text-lg">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
