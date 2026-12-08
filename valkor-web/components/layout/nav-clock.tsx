"use client"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { useNowSeconds } from "@/lib/use-now"
import { cn } from "@/lib/utils"

export const CITIES = [
  { label: "CDMX", name: "Ciudad de México", tz: "America/Mexico_City" },
  { label: "SHA", name: "Shanghái", tz: "Asia/Shanghai" },
  { label: "TYO", name: "Tokio", tz: "Asia/Tokyo" },
  { label: "NYC", name: "Nueva York", tz: "America/New_York" },
] as const

const formatters = new Map<string, Intl.DateTimeFormat>()
const fmt = (tz: string) => {
  let f = formatters.get(tz)
  if (!f) {
    f = new Intl.DateTimeFormat("es-MX", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
    formatters.set(tz, f)
  }
  return f
}

export function ClockText({ tz, now }: { tz: string; now: number | null }) {
  return <time suppressHydrationWarning>{now ? fmt(tz).format(new Date(now * 1000)) : "--:--:--"}</time>
}

export function NavClock({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const now = useNowSeconds()
  const main = CITIES[0]
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={`Hora en ${main.name}. Ver otras plazas`}
          className={cn(
            "whitespace-nowrap font-mono text-[11px] leading-none tabular-nums tracking-wider",
            tone === "light" ? "text-neutral-600" : "text-white/60",
            className,
          )}
        >
          <span className={tone === "light" ? "text-neutral-400" : "text-white/40"}>{main.label}</span>{" "}
          <ClockText tz={main.tz} now={now} />
        </button>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="border border-line bg-surface px-3 py-2 text-white">
        <ul className="space-y-1 font-mono text-[11px] tabular-nums tracking-wider">
          {CITIES.slice(1).map((c) => (
            <li key={c.tz} className="flex justify-between gap-6">
              <span className="text-white/50">{c.label} · {c.name}</span>
              <ClockText tz={c.tz} now={now} />
            </li>
          ))}
        </ul>
      </TooltipContent>
    </Tooltip>
  )
}
