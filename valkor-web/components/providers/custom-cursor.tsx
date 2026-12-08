"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const d = dot.current
    const r = ring.current
    if (!fine || reduced || !d || !r) return

    document.documentElement.classList.add("has-custom-cursor")
    gsap.set([d, r], { xPercent: -50, yPercent: -50, opacity: 0 })

    const dotX = gsap.quickTo(d, "x", { duration: 0.08, ease: "power3" })
    const dotY = gsap.quickTo(d, "y", { duration: 0.08, ease: "power3" })
    const ringX = gsap.quickTo(r, "x", { duration: 0.45, ease: "power3" })
    const ringY = gsap.quickTo(r, "y", { duration: 0.45, ease: "power3" })

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      gsap.to([d, r], { opacity: 1, duration: 0.2, overwrite: "auto" })
      dotX(e.clientX); dotY(e.clientY); ringX(e.clientX); ringY(e.clientY)
    }
    const over = (e: PointerEvent) => {
      const interactive = (e.target as HTMLElement).closest(
        "a, button, [role='button'], input, textarea, select, label, [data-cursor='hover']",
      )
      gsap.to(r, { scale: interactive ? 1.8 : 1, borderColor: interactive ? "#C4A77B" : "rgba(255,255,255,0.6)", duration: 0.3 })
      gsap.to(d, { scale: interactive ? 0 : 1, duration: 0.2 })
    }
    const leave = () => gsap.to([d, r], { opacity: 0, duration: 0.2 })

    window.addEventListener("pointermove", move, { passive: true })
    window.addEventListener("pointerover", over, { passive: true })
    document.documentElement.addEventListener("pointerleave", leave)
    return () => {
      document.documentElement.classList.remove("has-custom-cursor")
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerover", over)
      document.documentElement.removeEventListener("pointerleave", leave)
    }
  }, [])

  return (
    <>
      {/* mix-blend-difference: el anillo se ve sobre la navbar blanca y sobre negro */}
      <div ref={ring} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] size-8 rounded-full border border-white/60 opacity-0 mix-blend-difference" />
      <div ref={dot} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] size-1.5 rounded-full bg-gold opacity-0" />
    </>
  )
}
