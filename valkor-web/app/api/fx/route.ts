import { connection, NextResponse } from "next/server"
import { fromExchangeRateApi, fromFrankfurter, isValidFx } from "@/lib/fx"

// Caché de 1 h en servidor vía `use cache` + cacheLife en lib/fx.ts (Cache Components).
// connection() hace la ruta dinámica: un fallo no se queda congelado en el build.
export async function GET() {
  await connection()
  for (const get of [fromFrankfurter, fromExchangeRateApi]) {
    try {
      const data = await get()
      if (isValidFx(data)) {
        return NextResponse.json(data, {
          headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
        })
      }
    } catch {
      // intenta la siguiente fuente
    }
  }
  return NextResponse.json({ error: "unavailable" }, { status: 503 })
}
