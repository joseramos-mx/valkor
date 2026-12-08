"use client"

import { useRef } from "react"
import dynamic from "next/dynamic"
import { useMediaQuery } from "@/lib/use-media"
import { useNearViewport } from "@/lib/motion"

const MicroSlats = dynamic(() => import("@/components/ui/micro-slats"), { ssr: false })

/** Franja opcional entre Por qué Valkor y Servicios: la corriente que pasa. Solo en ≥ md, por rendimiento en móvil. */
export function SignalStrip() {
  const ref = useRef<HTMLDivElement>(null)
  const near = useNearViewport(ref)
  const desktop = useMediaQuery("(min-width: 768px)")
  return (
    <div ref={ref} aria-hidden className="relative hidden h-[180px] overflow-hidden bg-background md:block">
      {near && desktop && (
        <MicroSlats
          preset="signal"
          color="#3A2F1F"
          glintColor="#C4A77B"
          backgroundColor="#151414"
          slatWidth={8}
          slatHeight={22}
          gap={3}
          interactive={false}
          intro
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#151414_0%,transparent_30%,transparent_70%,#151414_100%)]" />
    </div>
  )
}
