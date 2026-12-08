import type { ReactNode } from "react"

/** [longitud, latitud] en grados */
export type LonLat = [number, number]

export type GlobeNode = {
  id: string
  label: string
  coords: LonLat
  icon?: ReactNode
  /** Nodo destacado: relleno dorado */
  emphasis?: boolean
  /** Etiqueta arriba del nodo (para nodos cercanos que se encimarían) */
  labelTop?: boolean
}

export type GlobeArc = { from: string; to: string }

export type GlobeColors = {
  /** relleno del borde de la esfera */
  ocean: string
  /** contorno exterior */
  outline: string
  /** retícula del hemisferio trasero */
  graticule: string
  /** malla exterior, encima de los puntos */
  mesh: string
  /** contornos de los continentes */
  land: string
  dots: string
  arc: string
}
