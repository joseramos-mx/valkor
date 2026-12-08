"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ArrowRight } from "@phosphor-icons/react"
import es, { IMAGES } from "@/content/es"
import { useScrollTo } from "@/components/providers/smooth-scroll"
import { cn } from "@/lib/utils"

const t = es.mega

export type MegaKey = "servicios" | "industrias" | "nosotros"
const COLUMN_KEYS: MegaKey[] = ["servicios", "industrias", "nosotros"]

export function MegaMenu({
  open,
  active,
  onClose,
}: {
  open: boolean
  active: MegaKey | null
  onClose: () => void
}) {
  const panel = useRef<HTMLDivElement>(null)
  const scrollTo = useScrollTo()

  // Entrada: clip-path de arriba hacia abajo
  useGSAP(
    () => {
      const el = panel.current
      if (!el) return
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (open) {
        gsap.set(el, { display: "block" })
        gsap.fromTo(
          el,
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0% 0)", duration: reduced ? 0 : 0.45, ease: "power3.out" },
        )
        gsap.fromTo(
          el.querySelectorAll("[data-mega-item]"),
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: reduced ? 0 : 0.4, stagger: 0.015, delay: reduced ? 0 : 0.1, ease: "power3.out" },
        )
      } else {
        gsap.to(el, {
          clipPath: "inset(0 0 100% 0)",
          duration: reduced ? 0 : 0.3,
          ease: "power3.in",
          onComplete: () => { gsap.set(el, { display: "none" }) },
        })
      }
    },
    { dependencies: [open] },
  )

  // Esc, clic fuera y foco atrapado
  useEffect(() => {
    if (!open) return
    const el = panel.current
    const first = el?.querySelector<HTMLElement>("a, button")
    const id = requestAnimationFrame(() => first?.focus())

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); return }
      if (e.key !== "Tab" || !el) return
      const items = Array.from(el.querySelectorAll<HTMLElement>("a, button")).filter((n) => !n.hasAttribute("disabled"))
      if (!items.length) return
      const a = items[0]
      const z = items[items.length - 1]
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
    }
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node
      if (el?.contains(target)) return
      if ((target as HTMLElement).closest?.("[data-mega-trigger]")) return
      onClose()
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onDown)
    return () => {
      cancelAnimationFrame(id)
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onDown)
    }
  }, [open, onClose])

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    onClose()
    scrollTo(href.replace("#", ""))
  }

  return (
    <div
      ref={panel}
      id="mega-menu"
      role="dialog"
      aria-modal="false"
      aria-label="Menú de secciones"
      data-lenis-prevent
      className="absolute inset-x-0 top-full hidden border-b border-line bg-surface text-white"
      style={{ clipPath: "inset(0 0 100% 0)" }}
    >
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex items-center justify-between border-b border-line py-3">
          <button type="button" onClick={onClose} className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/70 hover:text-gold">
            {es.nav.close}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_1fr_1.6fr]">
          {t.columns.map((col, i) => {
            const isActive = active === COLUMN_KEYS[i]
            return (
              <div key={col.title} className={cn("border-line py-8 pr-6 lg:border-r", i > 0 && "lg:pl-6")}>
                <p data-mega-item className={cn("eyebrow mb-5", isActive ? "text-gold" : "text-white/40")}>
                  {col.title}
                </p>
                <ul className="space-y-2.5">
                  {col.items.map((item) => (
                    <li key={item.label} data-mega-item>
                      <a href={item.href} onClick={go(item.href)} className="text-sm text-white/85 transition-colors hover:text-gold">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}

          <div className="grid gap-4 py-8 lg:grid-cols-2 lg:pl-6">
            <div data-mega-item className="relative hidden aspect-[4/3] overflow-hidden lg:block">
              <Image src={IMAGES.megaMenu} alt={t.feature.imageAlt} fill sizes="320px" className="object-cover grayscale" />
              <div className="absolute inset-0 bg-gold/15 mix-blend-multiply" />
            </div>
            <div data-mega-item className="flex flex-col justify-between border border-line bg-surface-2 p-5">
              <div>
                <p className="text-lg">{t.feature.title}</p>
                <p className="mt-2 text-sm text-white/60">{t.feature.text}</p>
              </div>
              <a
                href="#contacto"
                onClick={go("#contacto")}
                className="mt-6 inline-flex items-center justify-center gap-2 border border-white/30 px-4 py-2.5 text-sm transition-colors hover:border-gold hover:bg-gold hover:text-black"
              >
                {t.feature.cta}
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end border-t border-line py-3 font-mono text-[11px] text-white/40">
          <span>{t.copyright}</span>
        </div>
      </div>
    </div>
  )
}
