import type { GlobeColors } from "./types"

export const DEFAULT_COLORS: GlobeColors = {
  ocean: "rgba(17,16,16,0.6)",
  outline: "rgba(255,255,255,0.16)",
  graticule: "rgba(255,255,255,0.06)",
  mesh: "rgba(255,255,255,0.13)",
  land: "rgba(255,255,255,0.10)",
  dots: "#C4A77B",
  arc: "#C4A77B",
}

/** Radio de la esfera de puntos respecto a la malla exterior */
export const INNER = 0.94

/** Separación de la rejilla de puntos (más bajo = más puntos). 10 → un punto cada 0.8° */
export const DEFAULT_DOT_SPACING = 10

/** Opacidad del relleno oscuro de la esfera (centro). El borde usa `ocean`. */
export const SPHERE_ALPHA = 0.4

/** Opacidad de los puntos del hemisferio trasero */
export const BACK_DOT_ALPHA = 0.22

export const LAND_URL_LOCAL = "/geo/ne_110m_land.json"
export const LAND_URL_REMOTE =
  "https://raw.githubusercontent.com/martynafford/natural-earth-geojson/refs/heads/master/110m/physical/ne_110m_land.json"
