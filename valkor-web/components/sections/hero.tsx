"use client"

import { useRef } from "react"
import dynamic from "next/dynamic"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ArrowDown } from "@phosphor-icons/react"
import es from "@/content/es"
import { MOTION } from "@/lib/motion"
import { usePreloaderDone } from "@/lib/preloader"
import DecryptedText from "@/components/ui/text/decrypted-text"

const RotatingEarth = dynamic(() => import("@/components/ui/globe"), {
  ssr: false,
  loading: () => <div className="aspect-[5/3] w-full" />,
})

// Fondo de React Bits (Light Rays): haces de luz dorada tenue desde arriba
const LightRays = dynamic(() => import("@/components/ui/backgrounds/light-rays"), { ssr: false })

const t = es.hero

export function Hero() {
  const root = useRef<HTMLElement>(null)
  // La entrada del hero arranca cuando sube el telón del preloader
  const ready = usePreloaderDone()

  useGSAP(
    () => {
      if (!ready) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
        tl.from("[data-hero-fade]", { opacity: 0, y: 16, duration: 0.8, stagger: 0.1, delay: 0.5 })

        gsap.to("[data-globe-inner]", {
          yPercent: -10,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        })
      })
      return () => mm.revert()
    },
    { scope: root, dependencies: [ready] },
  )

  return (
    <section id="inicio" ref={root} className="relative overflow-hidden bg-ink pt-44 text-white sm:pt-52">
      {/* Haz de luz dorada desde arriba; se desvanece antes de llegar al globo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[80vh] min-h-[560px] [mask-image:linear-gradient(to_bottom,black_35%,transparent_95%)]"
      >
        {/* Se monta al subir el telón y a media resolución: la luz es difusa y no se nota */}
        {ready && <LightRays
          raysOrigin="top-center"
          raysColor="#C4A77B"
          raysSpeed={0.5}
          lightSpread={0.55}
          rayLength={1.3}
          fadeDistance={0.8}
          intensity={0.9}
          haze={0}
          atmosphere={0}
          saturation={1.1}
          noiseAmount={0.03}
          followMouse
          mouseInfluence={0.04}
          cursorShadow={false}
          clickPulse={false}
          opacity={0.7}
          maxDevicePixelRatio={0.5}
        />}
      </div>

      <div className="relative mx-auto max-w-[1280px] px-6 text-center">
        <h1
          className="mx-auto max-w-6xl text-balance font-normal"
          style={{ fontSize: "clamp(3rem, 7vw, 6.5rem)", letterSpacing: "-0.03em", lineHeight: 1 }}
        >
          {/* Texto que se descifra letra por letra al entrar en pantalla (React Bits) */}
          {ready ? (
          <DecryptedText
            text={t.title}
            animateOn="view"
            sequential
            revealDirection="start"
            speed={45}
            scrambleColor="#C4A77B"
            characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/#$%&*+=?"
          />
          ) : (
            <span className="invisible">{t.title}</span>
          )}
        </h1>
        <p data-hero-fade className="mx-auto mt-8 max-w-2xl text-base text-muted-foreground sm:text-lg">
          {t.subtitle}
        </p>
        <div data-hero-fade className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#contacto"
            className="inline-flex h-12 items-center bg-white px-6 text-sm text-black transition-colors hover:bg-gold"
          >
            {t.primary}
          </a>
          <a
            href="#proceso"
            className="inline-flex h-12 items-center gap-2 border border-line px-6 text-sm text-white transition-colors hover:border-gold hover:text-gold"
          >
            {t.secondary}
            <ArrowDown size={16} />
          </a>
        </div>
      </div>

      {/* Globo a casi todo el ancho, recortado por abajo: solo el hemisferio superior */}
      <div data-globe className="relative mx-auto mt-20 w-full max-w-[1600px] sm:mt-28">
        <div className="relative overflow-hidden" style={{ aspectRatio: "2 / 1" }}>
          <div data-globe-inner className="absolute inset-x-0 top-0">
            {/* Se monta al subir el telón: no compite con el preloader. Solo se pinta la parte visible. */}
            {ready && <RotatingEarth aspect={1} viewHeight={0.6} initialRotation={[95, -18]} />}
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
        </div>

      </div>
    </section>
  )
}
