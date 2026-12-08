"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { ReactLenis, useLenis, type LenisRef } from "lenis/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useReducedMotion } from "@/lib/use-media"

gsap.registerPlugin(ScrollTrigger)

export const NAV_OFFSET = -112

function LenisRoot() {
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

  return <ReactLenis root ref={lenisRef} options={{ autoRaf: false, lerp: 0.1, smoothWheel: true, anchors: { offset: NAV_OFFSET } }} />
}

/** Lenis en modo root (store global), así que no envuelve a los hijos: con movimiento reducido no se monta. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  return (
    <>
      {!reduced && <LenisRoot />}
      {children}
    </>
  )
}

/** Scroll suave a un ancla, con el offset de la navbar. Funciona también sin Lenis. */
export function useScrollTo() {
  const lenis = useLenis()
  return (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    if (lenis) lenis.scrollTo(el, { offset: NAV_OFFSET })
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + NAV_OFFSET })
    history.replaceState(null, "", `#${id}`)
  }
}
