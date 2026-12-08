import { cacheLife } from "next/cache"
import type { FxPayload } from "@/lib/fx-shared"

export { isValidFx, type FxPayload, type FxSource } from "@/lib/fx-shared"

// Fuente principal: Frankfurter (referencia del BCE, sin key, una vez por día hábil).
export async function fromFrankfurter(): Promise<FxPayload> {
  "use cache"
  cacheLife({ stale: 300, revalidate: 3600, expire: 86400 })
  const r = await fetch("https://api.frankfurter.dev/v1/latest?base=USD&symbols=MXN,CNY")
  if (!r.ok) throw new Error(`frankfurter ${r.status}`)
  const j = (await r.json()) as { date: string; rates: { MXN: number; CNY: number } }
  return { usdMxn: j.rates.MXN, cnyMxn: j.rates.MXN / j.rates.CNY, date: j.date, source: "frankfurter" }
}

// Respaldo: ExchangeRate-API open access (exige atribución visible cuando se usa).
export async function fromExchangeRateApi(): Promise<FxPayload> {
  "use cache"
  cacheLife({ stale: 300, revalidate: 3600, expire: 86400 })
  const r = await fetch("https://open.er-api.com/v6/latest/USD")
  if (!r.ok) throw new Error(`er-api ${r.status}`)
  const j = (await r.json()) as { result: string; time_last_update_utc: string; rates: Record<string, number> }
  if (j.result !== "success") throw new Error("er-api result")
  return {
    usdMxn: j.rates.MXN,
    cnyMxn: j.rates.MXN / j.rates.CNY,
    date: new Date(j.time_last_update_utc).toISOString().slice(0, 10),
    source: "exchangerate-api",
  }
}

// TODO [PENDIENTE] opcional: FIX oficial de Banxico (serie SF43718) con BANXICO_TOKEN en variables de entorno.
