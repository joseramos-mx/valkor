"use client"

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import es from "@/content/es"
import { MOTION, useReveal } from "@/lib/motion"

const t = es.nosotros

/** Palabra rotativa en dorado: impulsa / acelera / enciende. */
function RotatingWord({ words }: { words: readonly string[] }) {
  const box = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-rot]")
        gsap.set(items, { yPercent: 110, opacity: 0 })
        gsap.set(items[0], { yPercent: 0, opacity: 1 })
        const tl = gsap.timeline({ repeat: -1 })
        items.forEach((el, i) => {
          const next = items[(i + 1) % items.length]
          tl.to(el, { yPercent: -110, opacity: 0, duration: 0.6, ease: "power3.inOut" }, "+=2")
            .fromTo(next, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: "power3.inOut" }, "<")
        })
      })
      return () => mm.revert()
    },
    { scope: box },
  )

  return (
    <span ref={box} className="relative inline-grid overflow-hidden pb-[0.1em] align-bottom text-gold">
      {/* lector de pantalla: lee la primera palabra */}
      <span className="sr-only">{words[0]}</span>
      {words.map((w, i) => (
        <span
          key={w}
          data-rot
          aria-hidden
          className={`col-start-1 row-start-1 ${i === 0 ? "" : "opacity-0 motion-reduce:hidden"}`}
        >
          {w}.
        </span>
      ))}
    </span>
  )
}

export function MisionVision() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  return (
    <section id="nosotros" ref={root} className="bg-ink py-28 text-white sm:py-36">
      <div className="mx-auto max-w-[1280px] px-6">
        <h2 data-reveal className="font-normal" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: "-0.03em", lineHeight: 1.05 }}>
          {t.titleStart} <RotatingWord words={t.rotating} />
        </h2>

        <div className="mt-20 grid gap-12 border-t border-line pt-12 md:grid-cols-2 md:gap-20">
          {[t.mision, t.vision].map((b, i) => (
            <div key={b.label} data-reveal data-reveal-delay={i * 0.1}>
              <p className="eyebrow text-white/45">{b.label}</p>
              <p className="mt-5 text-lg leading-relaxed text-white/85 sm:text-xl">{b.text}</p>
            </div>
          ))}
        </div>

        <div id="valores" className="mt-28 scroll-mt-24">
          <p data-reveal className="eyebrow text-white/45">{t.valoresLabel}</p>
          <ol className="mt-8 border-t border-line">
            {t.valores.map((v, i) => (
              <li
                key={v.name}
                data-reveal
                className="group relative grid gap-3 overflow-hidden border-b border-line py-8 md:grid-cols-[80px_1fr_1.2fr] md:items-baseline md:gap-8"
              >
                {/* barrido dorado sutil al pasar el cursor */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                />
                <span className="font-mono text-xs tabular-nums text-white/35 transition-colors group-hover:text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-3xl tracking-tight transition-colors group-hover:text-gold sm:text-4xl">{v.name}</h3>
                <p className="text-base text-muted-foreground sm:text-lg">{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
