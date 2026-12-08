import * as d3 from "d3"
import type { Feature, FeatureCollection, Geometry } from "geojson"
import { LAND_URL_LOCAL, LAND_URL_REMOTE } from "./config"
import type { LonLat } from "./types"

const pointInPolygon = ([x, y]: LonLat, polygon: number[][]): boolean => {
  let inside = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i]
    const [xj, yj] = polygon[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

const pointInFeature = (point: LonLat, feature: Feature<Geometry>): boolean => {
  const g = feature.geometry
  if (g.type === "Polygon") {
    if (!pointInPolygon(point, g.coordinates[0])) return false
    for (let i = 1; i < g.coordinates.length; i++) if (pointInPolygon(point, g.coordinates[i])) return false
    return true
  }
  if (g.type === "MultiPolygon") {
    for (const polygon of g.coordinates) {
      if (!pointInPolygon(point, polygon[0])) continue
      let inHole = false
      for (let i = 1; i < polygon.length; i++) if (pointInPolygon(point, polygon[i])) { inHole = true; break }
      if (!inHole) return true
    }
  }
  return false
}

/**
 * Rejilla de área uniforme dentro de un polígono: el paso en longitud crece con
 * la latitud para que los puntos no se amontonen cerca de los polos.
 */
const dotsForFeature = (feature: Feature<Geometry>, spacing: number): LonLat[] => {
  const out: LonLat[] = []
  const [[minLng, minLat], [maxLng, maxLat]] = d3.geoBounds(feature)
  const step = spacing * 0.08
  const lat0 = Math.ceil(minLat / step) * step
  for (let lat = lat0; lat <= maxLat; lat += step) {
    const lngStep = step / Math.max(0.2, Math.cos((lat * Math.PI) / 180))
    const lng0 = Math.ceil(minLng / lngStep) * lngStep
    for (let lng = lng0; lng <= maxLng; lng += lngStep) {
      if (pointInFeature([lng, lat], feature)) out.push([lng, lat])
    }
  }
  return out
}

export const landDots = (land: FeatureCollection<Geometry>, spacing: number): LonLat[] =>
  land.features.flatMap((f) => dotsForFeature(f, spacing))

/** Puntos como vectores unitarios [x, y, z, ...]: rotarlos por cuadro no requiere trigonometría */
export type DotCloud = { vectors: Float32Array; count: number }

const toCloud = (flat: ArrayLike<number>): DotCloud => {
  const count = flat.length / 2
  const vectors = new Float32Array(count * 3)
  const rad = Math.PI / 180
  for (let i = 0; i < count; i++) {
    const lon = flat[i * 2] * rad
    const lat = flat[i * 2 + 1] * rad
    const cosLat = Math.cos(lat)
    vectors[i * 3] = cosLat * Math.cos(lon)
    vectors[i * 3 + 1] = cosLat * Math.sin(lon)
    vectors[i * 3 + 2] = Math.sin(lat)
  }
  return { vectors, count }
}

/**
 * Puntos precalculados por scripts/build-land-dots.mjs (public/geo/land-dots-<spacing>.json).
 * Si no existe el archivo para esa densidad, se calculan aquí (lento: bloquea el hilo principal).
 */
export async function loadDots(spacing: number, land: FeatureCollection<Geometry>): Promise<DotCloud> {
  try {
    const res = await fetch(`/geo/land-dots-${spacing}.json`)
    if (res.ok) return toCloud((await res.json()) as number[])
  } catch {}
  return toCloud(landDots(land, spacing).flat())
}

/** Continentes de Natural Earth: primero la copia local, luego la remota */
export async function loadLand(): Promise<FeatureCollection<Geometry>> {
  let res = await fetch(LAND_URL_LOCAL)
  if (!res.ok) res = await fetch(LAND_URL_REMOTE)
  if (!res.ok) throw new Error("land")
  return (await res.json()) as FeatureCollection<Geometry>
}

/** Retícula cada 10°, muestreada cada 2°, para dibujar a mano la cara trasera */
export const graticuleLines = (): LonLat[][] =>
  d3
    .geoGraticule()
    .step([10, 10])
    .precision(2)
    .lines()
    .map((l) => l.coordinates as LonLat[])
