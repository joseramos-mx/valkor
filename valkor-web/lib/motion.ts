"use client"

import { useEffect, useState, type RefObject } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger, useGSAP)

export const NO_MOTION = "(prefers-reduced-motion: reduce)"
export const MOTION = "(prefers-reduced-motion: no-preference)"

/**
 * Entrada sobria para todos los [data-reveal] dentro de `scope`:
 * fade + 16 px, power3.out, 0.8 s, al llegar al 85 % del viewport.
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 16,
            duration: 0.8,
            ease: "power3.out",
            delay: Number(el.dataset.revealDelay ?? 0),
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          })
        })
      })
      return () => mm.revert()
    },
    { scope },
  )
}

/** true cuando el elemento está a menos de `margin` del viewport (para montar WebGL/canvas tarde). */
export function useNearViewport(ref: RefObject<HTMLElement | null>, margin = "400px") {
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || near) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) { setNear(true); io.disconnect() }
      },
      { rootMargin: margin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, margin, near])
  return near
}

/** Divide un texto en palabras envueltas en <span> (para reveals por palabra). */
export const splitWords = (text: string) => text.split(/\s+/).filter(Boolean)
