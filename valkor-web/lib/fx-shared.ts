// Tipos y helpers del tipo de cambio que comparten servidor y cliente.

export type FxSource = "frankfurter" | "exchangerate-api"

export type FxPayload = {
  usdMxn: number
  cnyMxn: number
  date: string
  source: FxSource
}

export const isValidFx = (d: unknown): d is FxPayload => {
  const x = d as Partial<FxPayload> | null
  return !!x && Number.isFinite(x.usdMxn) && Number.isFinite(x.cnyMxn) && typeof x.date === "string"
}

export const fmt4 = (n: number) =>
  new Intl.NumberFormat("es-MX", { minimumFractionDigits: 4, maximumFractionDigits: 4 }).format(n)

export const fmtDate = (iso: string) => {
  const d = new Date(`${iso.slice(0, 10)}T12:00:00Z`)
  return Number.isNaN(d.getTime())
    ? iso
    : new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(d)
}
