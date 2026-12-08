// Precalcula los puntos del globo (rejilla de área uniforme dentro de los continentes)
// para no hacerlo en el navegador, donde bloqueaba el hilo principal ~700 ms.
// Uso: node scripts/build-land-dots.mjs [spacing=10]
// Salida: public/geo/land-dots-<spacing>.json → [lng0, lat0, lng1, lat1, ...] con 2 decimales.
import { readFileSync, writeFileSync } from "node:fs"
import { geoBounds } from "d3"

const spacing = Number(process.argv[2] ?? 10)
const land = JSON.parse(readFileSync(new URL("../public/geo/ne_110m_land.json", import.meta.url), "utf8"))

const pointInPolygon = ([x, y], polygon) => {
  let inside = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i]
    const [xj, yj] = polygon[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

const pointInFeature = (point, feature) => {
  const g = feature.geometry
  const polygons = g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : []
  for (const polygon of polygons) {
    if (!pointInPolygon(point, polygon[0])) continue
    if (!polygon.slice(1).some((hole) => pointInPolygon(point, hole))) return true
  }
  return false
}

const out = []
const step = spacing * 0.08
for (const feature of land.features) {
  const [[minLng, minLat], [maxLng, maxLat]] = geoBounds(feature)
  for (let lat = Math.ceil(minLat / step) * step; lat <= maxLat; lat += step) {
    const lngStep = step / Math.max(0.2, Math.cos((lat * Math.PI) / 180))
    for (let lng = Math.ceil(minLng / lngStep) * lngStep; lng <= maxLng; lng += lngStep) {
      if (pointInFeature([lng, lat], feature)) out.push(Math.round(lng * 100) / 100, Math.round(lat * 100) / 100)
    }
  }
}

const file = new URL(`../public/geo/land-dots-${spacing}.json`, import.meta.url)
writeFileSync(file, JSON.stringify(out))
console.log(`${out.length / 2} puntos → ${file.pathname}`)
