"use client"

import { useCallback, useEffect, useState } from "react"
import { List, Plus } from "@phosphor-icons/react"
import es from "@/content/es"
import { useScrollTo } from "@/components/providers/smooth-scroll"
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { FxTicker } from "./fx-ticker"
import { Wordmark } from "./logo"
import { MegaMenu, type MegaKey } from "./mega-menu"
import { NavClock } from "./nav-clock"
import { cn } from "@/lib/utils"

const t = es.nav

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [compact, setCompact] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [mega, setMega] = useState<MegaKey | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)
  const scrollTo = useScrollTo()
  const closeMega = useCallback(() => setMega(null), [])

  // Compacta a 56 px pasados 120 px; se oculta al bajar y reaparece al subir.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 8)
      setCompact(y > 120)
      if (y > 120 && y > last + 4) setHidden(true)
      else if (y < last - 4 || y <= 120) setHidden(false)
      last = y
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setMega(null)
    setSheetOpen(false)
    // Esperar a que el Sheet suelte el scroll del body
    requestAnimationFrame(() => scrollTo(id))
  }

  const isHidden = hidden && !mega

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 bg-ink/55 text-white backdrop-blur-xl backdrop-saturate-150 transition-transform duration-300 ease-out",
        isHidden && "-translate-y-full",
      )}
    >
      <TopBar />
      <div
        className={cn(
          "relative border-b transition-[height,border-color] duration-300",
          compact ? "h-14" : "h-16",
          scrolled || mega ? "border-white/10" : "border-white/5",
        )}
      >
        <nav aria-label="Principal" className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-6 px-6">
          <a href="#inicio" onClick={go("inicio")} className="shrink-0" aria-label="Valkor, ir al inicio">
            <Wordmark />
          </a>

          <ul className="hidden items-center gap-5 whitespace-nowrap lg:flex xl:gap-6">
            {t.links.map((l) =>
              l.mega ? (
                <li key={l.id}>
                  <button
                    type="button"
                    data-mega-trigger
                    aria-expanded={mega === l.id}
                    aria-controls="mega-menu"
                    onClick={() => setMega((m) => (m === l.id ? null : (l.id as MegaKey)))}
                    className="group inline-flex items-center gap-1 text-[13px] text-white/70 transition-colors hover:text-white aria-expanded:text-white"
                  >
                    {l.label}
                    <Plus
                      size={12}
                      className={cn("transition-transform duration-300", mega === l.id && "rotate-45")}
                    />
                  </button>
                </li>
              ) : (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={go(l.id)} className="text-[13px] text-white/70 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ),
            )}
          </ul>

          <div className="hidden items-center gap-4 whitespace-nowrap lg:flex xl:gap-5">
            <LanguageSwitch />
            <a
              href="#contacto"
              onClick={go("contacto")}
              className="inline-flex h-9 shrink-0 items-center bg-white px-4 text-[13px] text-black transition-colors hover:bg-gold"
            >
              {t.cta}
            </a>
          </div>

          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <button type="button" className="lg:hidden" aria-label={t.menu}>
                <List size={26} />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              data-lenis-prevent
              className="dark w-full max-w-none border-none bg-ink p-0 text-white sm:max-w-none data-[side=right]:w-full data-[side=right]:sm:max-w-none"
            >
              <SheetTitle className="sr-only">{t.menu}</SheetTitle>
              <SheetDescription className="sr-only">Navegación de Valkor</SheetDescription>
              <div className="flex h-full flex-col overflow-y-auto px-6 pb-8 pt-6">
                <Wordmark />
                <ul className="mt-12 space-y-1">
                  {[...t.links, { id: "valor", label: "Por qué Valkor", mega: false }].map((l) => (
                    <li key={l.id}>
                      <a href={`#${l.id}`} onClick={go(l.id)} className="block border-b border-line py-4 text-2xl tracking-tight hover:text-gold">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contacto"
                  onClick={go("contacto")}
                  className="mt-auto inline-flex h-12 items-center justify-center bg-white text-black transition-colors hover:bg-gold"
                >
                  {t.cta}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </nav>
      </div>

      <MegaMenu open={!!mega} active={mega} onClose={closeMega} />
    </header>
  )
}

/** Barra superior: reloj de plazas y tipo de cambio, sobre el mismo vidrio del header. */
function TopBar() {
  return (
    <div className="dark h-8 border-b border-white/5 bg-black/20 text-white">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-3 px-3 sm:px-6">
        <NavClock tone="dark" />
        <FxTicker tone="dark" />
      </div>
    </div>
  )
}

function LanguageSwitch() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="font-mono text-[11px] tracking-wider text-white/40" tabIndex={0}>
          <span className="text-white">{t.language.current}</span> / <span className="text-white/40">{t.language.next}</span>
        </span>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="border border-line bg-surface text-white">
        {t.language.soon}
      </TooltipContent>
    </Tooltip>
  )
}
