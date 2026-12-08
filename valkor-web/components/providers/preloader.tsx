"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { useLenis } from "lenis/react"
import { Monogram } from "@/components/layout/logo"
import { ClockText } from "@/components/layout/nav-clock"
import es from "@/content/es"
import { useNowSeconds } from "@/lib/use-now"
import { markPreloaderDone } from "@/lib/preloader"

const t = es.preloader

/**
 * Telón de entrada: monograma, línea de progreso y contador 000–100.
 * Se renderiza desde el servidor (sin destello del contenido) y se oculta por CSS
 * cuando <html data-preloaded> o sin JavaScript (noscript en el layout).
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLSpanElement>(null)
  const [gone, setGone] = useState(false)
  const lenis = useLenis()
  const now = useNowSeconds()
  // Ya visto en esta sesión o movimiento reducido (marcado por el script inline del layout)
  const skip = useSyncExternalStore(
    () => () => {},
    () => document.documentElement.hasAttribute("data-preloaded"),
    () => false,
  )
  const active = !skip && !gone

  // Sin scroll mientras el telón está puesto
  useEffect(() => {
    if (!active) return
    lenis?.stop()
    document.documentElement.style.overflow = "hidden"
    return () => {
      lenis?.start()
      document.documentElement.style.overflow = ""
    }
  }, [active, lenis])

  useGSAP(
    () => {
      const el = root.current
      if (!el || document.documentElement.hasAttribute("data-preloaded")) return
      const progress = { v: 0 }
      const render = () => {
        if (count.current) count.current.textContent = String(Math.round(progress.v)).padStart(3, "0")
      }

      const tl = gsap.timeline({ paused: true })
      tl.from("[data-pre-mark]", { opacity: 0, y: 12, filter: "blur(6px)", duration: 0.8, ease: "power3.out" })
        .from("[data-pre-meta]", { opacity: 0, duration: 0.5, stagger: 0.08 }, "<0.2")
        .to(progress, { v: 100, duration: 1.6, ease: "power2.inOut", onUpdate: render }, "<")
        .to("[data-pre-bar]", { scaleX: 1, duration: 1.6, ease: "power2.inOut" }, "<")
        .to("[data-pre-inner]", { opacity: 0, y: -16, duration: 0.45, ease: "power2.in" }, "+=0.15")
        .add(() => markPreloaderDone(), "<0.25")
        .to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "power4.inOut" }, "<")
        .add(() => setGone(true))

      // Arranca cuando las fuentes estén listas (máx. 1.2 s de espera)
      const start = () => tl.play()
      const timeout = setTimeout(start, 1200)
      document.fonts?.ready.then(() => { clearTimeout(timeout); start() })

      return () => clearTimeout(timeout)
    },
    { scope: root },
  )

  if (!active) return null

  return (
    <div
      ref={root}
      id="preloader"
      aria-hidden
      className="fixed inset-0 z-[100] bg-ink text-white"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <div data-pre-inner className="flex h-full flex-col justify-between p-6 font-mono text-[11px] uppercase tracking-[0.2em] sm:p-10">
        <div className="flex justify-between text-white/40">
          <span data-pre-meta>{t.label}</span>
          <span data-pre-meta className="tabular-nums">
            CDMX <ClockText tz="America/Mexico_City" now={now} />
          </span>
        </div>

        <div className="flex flex-col items-center gap-10">
          <div data-pre-mark>
            <Monogram className="w-36 sm:w-44" />
          </div>
          <div data-pre-meta className="relative h-px w-56 bg-white/10 sm:w-72">
            <div data-pre-bar className="absolute inset-0 origin-left scale-x-0 bg-gold" />
          </div>
        </div>

        <div className="flex items-end justify-between">
          <span data-pre-meta className="max-w-[60%] text-white/40">{t.tagline}</span>
          <span data-pre-meta className="text-3xl tabular-nums tracking-tight text-gold sm:text-5xl">
            <span ref={count}>000</span>
          </span>
        </div>
      </div>
    </div>
  )
}
