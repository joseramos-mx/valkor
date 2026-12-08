"use client"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import es from "@/content/es"
import { fmt4, fmtDate } from "@/lib/fx-shared"
import { useFx } from "@/lib/use-fx"
import { cn } from "@/lib/utils"

const t = es.fx

/** USD/MXN y CNY/MXN. Referencia diaria del BCE (Frankfurter), no tiempo real. */
export function FxTicker({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const { data, stale } = useFx()
  const live = !!data && !stale
  const label = tone === "light" ? "text-neutral-400" : "text-white/40"
  const value = tone === "light" ? "text-neutral-700" : "text-white/75"

  const body = (
    <span className={cn("inline-flex items-center gap-2 whitespace-nowrap sm:gap-3 font-mono text-[11px] tabular-nums tracking-wider", className)}>
      <span
        aria-hidden
        className={cn("size-1.5 shrink-0 rounded-full", live ? "bg-gold" : "bg-neutral-400")}
      />
      <span>
        <span className={label}>USD/MXN</span>{" "}
        <span className={value}>{data ? fmt4(data.usdMxn) : "——"}</span>
      </span>
      <span>
        <span className={label}>CNY/MXN</span>{" "}
        <span className={value}>{data ? fmt4(data.cnyMxn) : "——"}</span>
      </span>
    </span>
  )

  const source = data?.source === "exchangerate-api" ? t.erApi : t.ecb

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button type="button" aria-label={`${t.reference}. USD/MXN y CNY/MXN`} className="outline-none">
          {body}
        </button>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="flex-col items-start border border-line bg-surface px-3 py-2 font-mono text-[11px] text-white/80">
        {data ? (
          <>
            <span>
              {t.reference} · {source} · {fmtDate(data.date)}
            </span>
            {stale && <span className="text-white/50">{t.stale}</span>}
            {data.source === "exchangerate-api" && (
              <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-2">
                {t.attribution}
              </a>
            )}
          </>
        ) : (
          <span>{t.loading}</span>
        )}
      </TooltipContent>
    </Tooltip>
  )
}

/** Atribución visible de la fuente (footer). ExchangeRate-API la exige cuando se usa. */
export function FxAttribution({ className }: { className?: string }) {
  const { data } = useFx()
  if (!data) return null
  if (data.source === "exchangerate-api")
    return (
      <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer" className={cn("underline underline-offset-2 hover:text-gold", className)}>
        {t.attribution}
      </a>
    )
  return (
    <a href="https://frankfurter.dev" target="_blank" rel="noopener noreferrer" className={cn("hover:text-gold", className)}>
      {t.reference} · {t.ecb} · {fmtDate(data.date)}
    </a>
  )
}
