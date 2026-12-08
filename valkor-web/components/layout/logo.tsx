import Image from "next/image"
import { cn } from "@/lib/utils"

// Archivos ORIGINALES del logo en public/brand (recortados de valkor-logo-original.png, sin redibujar).
// TODO [PENDIENTE] pedir versión positiva del logo (negro sobre blanco, SVG) para la navbar blanca.
// Mientras tanto, en fondos claros se invierte el wordmark blanco original con CSS.

export function Wordmark({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Image
      src="/brand/valkor-wordmark.png"
      alt="Valkor"
      width={916}
      height={86}
      priority
      className={cn("h-auto w-[112px] sm:w-[132px]", tone === "light" && "invert", className)}
    />
  )
}

export function Monogram({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/valkor-monogram.png"
      alt=""
      aria-hidden
      width={668}
      height={301}
      className={cn("h-auto w-14", className)}
    />
  )
}
