import * as d3 from "d3"
import type { FeatureCollection, Geometry, LineString, MultiLineString } from "geojson"
import { BACK_DOT_ALPHA, INNER, SPHERE_ALPHA } from "./config"
import type { DotCloud } from "./geo"
import type { GlobeColors, LonLat } from "./types"

const RAD = Math.PI / 180

/** Degradados que solo dependen del tamaño: se crean al redimensionar, no en cada cuadro */
export type Gradients = { interior: CanvasGradient; innerShade: CanvasGradient; volume: CanvasGradient }

export function buildGradients(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, colors: GlobeColors): Gradients {
  const interior = ctx.createRadialGradient(cx, cy, 0, cx, cy, r)
  interior.addColorStop(0, `rgba(7,6,6,${SPHERE_ALPHA})`)
  interior.addColorStop(1, colors.ocean)

  const innerShade = ctx.createRadialGradient(cx, cy, r * 0.35, cx, cy, r)
  innerShade.addColorStop(0, "rgba(10,9,9,0)")
  innerShade.addColorStop(1, "rgba(10,9,9,0.45)")

  const volume = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.45, r * 0.05, cx, cy, r * 1.05)
  volume.addColorStop(0, "rgba(0,0,0,0)")
  volume.addColorStop(0.5, "rgba(0,0,0,0.12)")
  volume.addColorStop(1, "rgba(0,0,0,0.4)")

  return { interior, innerShade, volume }
}

/**
 * Rotación de la proyección ortográfica de d3 ([λ, φ], sin γ) aplicada a un vector
 * unitario. Equivale a d3.geoRotation pero sin trigonometría por punto.
 */
type Rotation = { cl: number; sl: number; cp: number; sp: number }

const rotationOf = (rotate: [number, number, number]): Rotation => ({
  cl: Math.cos(rotate[0] * RAD),
  sl: Math.sin(rotate[0] * RAD),
  cp: Math.cos(rotate[1] * RAD),
  sp: Math.sin(rotate[1] * RAD),
})

/** Todo lo que una capa necesita para dibujar un cuadro */
export type Frame = {
  ctx: CanvasRenderingContext2D
  projection: d3.GeoProjection
  path: d3.GeoPath
  colors: GlobeColors
  gradients: Gradients
  rot: Rotation
  cx: number
  cy: number
  /** radio de la malla exterior */
  r: number
  /** radio de la esfera interior de puntos */
  ri: number
}

export function makeFrame(
  ctx: CanvasRenderingContext2D,
  projection: d3.GeoProjection,
  path: d3.GeoPath,
  colors: GlobeColors,
  gradients: Gradients,
): Frame {
  const [cx, cy] = projection.translate()
  const r = projection.scale()
  return { ctx, projection, path, colors, gradients, rot: rotationOf(projection.rotate()), cx, cy, r, ri: r * INNER }
}

const circle = ({ ctx, cx, cy, r }: Frame) => {
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, 2 * Math.PI)
}

/** Buffers reutilizables para las posiciones proyectadas (sin basura por cuadro) */
export type DotBuffers = { front: Float32Array; back: Float32Array; nFront: number; nBack: number }

export const makeDotBuffers = (count: number): DotBuffers => ({
  front: new Float32Array(count * 2),
  back: new Float32Array(count * 2),
  nFront: 0,
  nBack: 0,
})

/** Proyecta todos los puntos una sola vez por cuadro y los separa en cara frontal y trasera */
export function projectDots(f: Frame, cloud: DotCloud, out: DotBuffers) {
  const { cl, sl, cp, sp } = f.rot
  const { cx, cy, ri } = f
  const v = cloud.vectors
  let nf = 0
  let nb = 0
  for (let i = 0; i < v.length; i += 3) {
    const x0 = v[i]
    const y0 = v[i + 1]
    const z = v[i + 2]
    const x = x0 * cl - y0 * sl
    const y = x0 * sl + y0 * cl
    const depth = x * cp - z * sp
    const k = z * cp + x * sp
    const sx = cx + ri * y
    const sy = cy - ri * k
    if (depth >= 0) { out.front[nf++] = sx; out.front[nf++] = sy }
    else { out.back[nb++] = sx; out.back[nb++] = sy }
  }
  out.nFront = nf
  out.nBack = nb
}

/** 1. Interior de la esfera: oscuro al centro, sin brillo */
export function drawInterior(f: Frame) {
  circle(f)
  f.ctx.fillStyle = f.gradients.interior
  f.ctx.fill()
}

/** 2. Hemisferio trasero visto a través de la esfera: retícula y puntos tenues */
export function drawBackHemisphere(f: Frame, lines: LonLat[][], dots: DotBuffers) {
  const { ctx, r, cx, cy } = f
  const { cl, sl, cp, sp } = f.rot
  ctx.beginPath()
  for (const line of lines) {
    let drawing = false
    for (const [lon, lat] of line) {
      const cosLat = Math.cos(lat * RAD)
      const x0 = cosLat * Math.cos(lon * RAD)
      const y0 = cosLat * Math.sin(lon * RAD)
      const z = Math.sin(lat * RAD)
      const x = x0 * cl - y0 * sl
      const y = x0 * sl + y0 * cl
      if (x * cp - z * sp >= 0) { drawing = false; continue }
      const sx = cx + r * y
      const sy = cy - r * (z * cp + x * sp)
      if (drawing) ctx.lineTo(sx, sy)
      else { ctx.moveTo(sx, sy); drawing = true }
    }
  }
  ctx.strokeStyle = f.colors.graticule
  ctx.lineWidth = 1
  ctx.stroke()

  // Puntos traseros como cuadritos: a este tamaño y opacidad no se distinguen de círculos
  const s = Math.max(1, r / 300)
  ctx.globalAlpha = BACK_DOT_ALPHA
  ctx.fillStyle = f.colors.dots
  for (let i = 0; i < dots.nBack; i += 2) ctx.fillRect(dots.back[i] - s / 2, dots.back[i + 1] - s / 2, s, s)
  ctx.globalAlpha = 1
}

/** 3. Sombra interior: lo de atrás se desvanece hacia el borde */
export function drawInnerShade(f: Frame) {
  circle(f)
  f.ctx.fillStyle = f.gradients.innerShade
  f.ctx.fill()
}

/** 4. Cara frontal de la esfera interior: contornos de continentes y puntos */
export function drawLand(f: Frame, land: FeatureCollection<Geometry>, dots: DotBuffers) {
  const { ctx, projection, path, r, ri } = f
  projection.scale(ri)
  ctx.beginPath()
  path(land)
  projection.scale(r)
  ctx.strokeStyle = f.colors.land
  ctx.lineWidth = 1
  ctx.stroke()

  const radius = Math.max(0.8, r / 320)
  ctx.beginPath()
  for (let i = 0; i < dots.nFront; i += 2) {
    const x = dots.front[i]
    const y = dots.front[i + 1]
    ctx.moveTo(x + radius, y)
    ctx.arc(x, y, radius, 0, 2 * Math.PI)
  }
  ctx.fillStyle = f.colors.dots
  ctx.fill()
}

/** 5. Volumen: sombra oscura, más densa hacia abajo a la derecha */
export function drawVolumeShadow(f: Frame) {
  circle(f)
  f.ctx.fillStyle = f.gradients.volume
  f.ctx.fill()
}

/** 6. Malla exterior encima de los puntos, como una jaula */
export function drawMesh(f: Frame, graticule: MultiLineString) {
  const { ctx, path } = f
  ctx.beginPath()
  path(graticule)
  ctx.strokeStyle = f.colors.mesh
  ctx.lineWidth = 1
  ctx.stroke()
  circle(f)
  ctx.strokeStyle = f.colors.outline
  ctx.stroke()
}

/** 7. Rutas punteadas animadas */
export function drawArcs(f: Frame, arcs: LineString[], t: number) {
  if (!arcs.length) return
  const { ctx, path } = f
  ctx.save()
  ctx.setLineDash([4, 6])
  ctx.lineDashOffset = -t / 40
  ctx.strokeStyle = f.colors.arc
  ctx.lineWidth = 1.5
  for (const line of arcs) {
    ctx.beginPath()
    path(line)
    ctx.stroke()
  }
  ctx.restore()
}
