"use client"

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { Handshake, Path, Scales, type Icon } from "@phosphor-icons/react"
import es from "@/content/es"
import { MOTION, splitWords, useReveal } from "@/lib/motion"

const t = es.valor

const ICONS: Record<(typeof t.pillars)[number]["icon"], Icon> = {
  handshake: Handshake,
  scales: Scales,
  path: Path,
}

function Pillar({ n, pillar }: { n: number; pillar: (typeof t.pillars)[number] }) {
  const Glyph = ICONS[pillar.icon]
  return (
    <li data-reveal data-reveal-delay={n * 0.08} className="border-t border-line pt-8">
      <div className="flex items-center justify-between">
        <Glyph size={28} weight="light" className="text-gold" />
        <span className="font-mono text-xs tabular-nums tracking-[0.2em] text-white/35">
          {String(n + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-8 text-xl tracking-tight sm:text-2xl">{pillar.title}</h3>
      <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/60 sm:text-base">{pillar.text}</p>
    </li>
  )
}

/** Frase que pasa de white/20 a white palabra por palabra con el scroll. */
function RevealLine({ text }: { text: string }) {
  return (
    <p data-scroll-reveal className="h2 text-balance">
      {splitWords(text).map((w, i) => (
        <span key={i} data-word className="text-white/20 motion-reduce:text-white">
          {w}{" "}
        </span>
      ))}
    </p>
  )
}

export function Valor() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap.to("[data-scroll-reveal] [data-word]", {
          color: "#FFFFFF",
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: "[data-scroll-reveal]", start: "top 85%", end: "bottom 55%", scrub: true },
        })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section id="valor" ref={root} className="bg-ink py-28 text-white sm:py-40">
      <div className="mx-auto max-w-[1280px] px-6">
        <h2 data-reveal className="h2 max-w-3xl text-balance">{t.title}</h2>

        <ul className="mt-16 grid gap-12 sm:mt-24 md:grid-cols-3 md:gap-10">
          {t.pillars.map((p, i) => (
            <Pillar key={p.title} n={i} pillar={p} />
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-28 max-w-4xl px-6 text-center sm:mt-40">
        <RevealLine text={t.closing} />
      </div>
    </section>
  )
}
