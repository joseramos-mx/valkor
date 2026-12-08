import { CtaContacto } from "@/components/sections/cta-contacto"
import { Hero } from "@/components/sections/hero"
import { Valor } from "@/components/sections/valor"
import { Industrias } from "@/components/sections/industrias"
import { MisionVision } from "@/components/sections/mision-vision"
import { Proceso } from "@/components/sections/proceso"
import { Servicios } from "@/components/sections/servicios"
import { SignalStrip } from "@/components/sections/signal-strip"

export default function Home() {
  return (
    <>
      <Hero />
      <Valor />
      <SignalStrip />
      <Servicios />
      <Proceso />
      <Industrias />
      <MisionVision />
      <CtaContacto />
    </>
  )
}
