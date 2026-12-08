"use client"

import { useEffect, useRef, useState } from "react"
import * as d3 from "d3"
import type { FeatureCollection, Geometry, LineString } from "geojson"
import { DEFAULT_COLORS, DEFAULT_DOT_SPACING } from "./config"
import { attachDrag } from "./drag"
import { graticuleLines, loadDots, loadLand, type DotCloud } from "./geo"
import { GlobeNodeMarker } from "./globe-node-marker"
import {
  drawArcs,
  drawBackHemisphere,
  drawInnerShade,
  drawInterior,
  drawLand,
  drawMesh,
  drawVolumeShadow,
  buildGradients,
  makeDotBuffers,
  makeFrame,
  projectDots,
  type DotBuffers,
  type Gradients,
} from "./layers"
import type { GlobeArc, GlobeColors, GlobeNode, LonLat } from "./types"

export interface RotatingEarthProps {
  /** alto / ancho de la escena (la esfera se ajusta a este cuadro); el ancho sigue al contenedor */
  aspect?: number
  /**
   * alto / ancho de lo que realmente se dibuja, recortando por abajo.
   * Si el globo se muestra recortado, esto evita pintar píxeles que no se ven.
   */
  viewHeight?: number
  className?: string
  nodes?: GlobeNode[]
  arcs?: GlobeArc[]
  colors?: Partial<GlobeColors>
  /** grados por cuadro */
  rotationSpeed?: number
  /** [lambda, phi] inicial; [100, -15] centra México */
  initialRotation?: [number, number]
  /** separación de la rejilla de puntos (más bajo = más puntos) */
  dotSpacing?: number
  interactive?: boolean
}

export default function RotatingEarth({
  aspect = 0.8,
  viewHeight,
  className = "",
  nodes = [],
  arcs = [],
  colors,
  rotationSpeed = 0.12,
  initialRotation = [100, -15],
  dotSpacing = DEFAULT_DOT_SPACING,
  interactive = true,
}: RotatingEarthProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodeRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const paletteKey = JSON.stringify({ ...DEFAULT_COLORS, ...colors })
  const geoKey = JSON.stringify({ n: nodes.map((n) => [n.id, n.coords]), arcs, initialRotation })

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!wrap || !canvas || !ctx) return

    const palette: GlobeColors = JSON.parse(paletteKey)
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let cancelled = false
    let visible = true
    let autoRotate = !reduced
    let width = 0
    let height = 0
    const rotation: [number, number] = [initialRotation[0], initialRotation[1]]

    const projection = d3.geoOrthographic().clipAngle(90).rotate(rotation)
    const path = d3.geoPath(projection, ctx)
    const graticule = d3.geoGraticule10()
    const backLines = graticuleLines()
    const byId = new Map(nodes.map((n) => [n.id, n]))
    const arcLines: LineString[] = arcs.flatMap((a) => {
      const from = byId.get(a.from)
      const to = byId.get(a.to)
      return from && to ? [{ type: "LineString", coordinates: [from.coords, to.coords] }] : []
    })

    let land: FeatureCollection<Geometry> | null = null
    let cloud: DotCloud | null = null
    let buffers: DotBuffers | null = null
    let gradients: Gradients | null = null

    const placeNodes = () => {
      const rot = projection.rotate()
      const center: LonLat = [-rot[0], -rot[1]]
      for (const n of nodes) {
        const el = nodeRefs.current[n.id]
        if (!el) continue
        const xy = projection(n.coords)
        const onFront = d3.geoDistance(n.coords, center) < Math.PI / 2 - 0.08
        if (!xy || !onFront) { el.style.opacity = "0"; continue }
        el.style.opacity = "1"
        el.style.transform = `translate(${xy[0]}px, ${xy[1]}px) translate(-50%, -50%)`
      }
    }

    const render = (t: number) => {
      if (!width || !gradients) return
      ctx.clearRect(0, 0, width, height)
      const frame = makeFrame(ctx, projection, path, palette, gradients)
      if (cloud && buffers) projectDots(frame, cloud, buffers)
      else if (buffers) { buffers.nFront = 0; buffers.nBack = 0 }
      const dots = buffers ?? makeDotBuffers(0)
      drawInterior(frame)
      drawBackHemisphere(frame, backLines, dots)
      drawInnerShade(frame)
      if (land) drawLand(frame, land, dots)
      drawVolumeShadow(frame)
      drawMesh(frame, graticule)
      drawArcs(frame, arcLines, t)
      placeNodes()
    }

    const resize = () => {
      width = wrap.clientWidth
      const sceneHeight = Math.round(width * aspect)
      height = Math.round(width * (viewHeight ?? aspect))
      // Densidad de píxeles limitada: máx. 1.5× y nunca más de ~2400 px de ancho real
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5, 2400 / Math.max(1, width))
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const r = Math.min(width, sceneHeight) / 2.1
      projection.scale(r).translate([width / 2, sceneHeight / 2])
      gradients = buildGradients(ctx, width / 2, sceneHeight / 2, r, palette)
      render(performance.now())
    }

    loadLand()
      .then(async (json) => {
        const c = await loadDots(dotSpacing, json)
        if (cancelled) return
        land = json
        cloud = c
        buffers = makeDotBuffers(c.count)
        setIsLoading(false)
        render(performance.now())
      })
      .catch(() => {
        if (!cancelled) { setError("No se pudo cargar el mapa"); setIsLoading(false) }
      })

    const timer = d3.timer((elapsed) => {
      if (!visible) return
      if (autoRotate) {
        rotation[0] += rotationSpeed
        projection.rotate(rotation)
      }
      render(elapsed)
    })

    const detachDrag = interactive
      ? attachDrag(canvas, rotation, {
          onStart: () => { autoRotate = false },
          onMove: () => { projection.rotate(rotation) },
          onEnd: () => { autoRotate = !reduced },
        })
      : () => {}

    const ro = new ResizeObserver(resize)
    ro.observe(wrap)
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    io.observe(wrap)
    resize()

    return () => {
      cancelled = true
      timer.stop()
      ro.disconnect()
      io.disconnect()
      detachDrag()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aspect, viewHeight, paletteKey, geoKey, rotationSpeed, dotSpacing, interactive])

  return (
    <div ref={wrapRef} className={`relative w-full select-none ${className}`}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Globo terráqueo con los continentes en puntos dorados"
        className={`block w-full touch-pan-y transition-opacity duration-700 ${isLoading ? "opacity-0" : "opacity-100"} ${interactive ? "cursor-grab active:cursor-grabbing" : ""}`}
        data-cursor="hover"
      />
      {nodes.map((n) => (
        <GlobeNodeMarker key={n.id} node={n} ref={(el) => { nodeRefs.current[n.id] = el }} />
      ))}
      {error && <div className="absolute inset-0 grid place-items-center text-sm text-muted-foreground">{error}</div>}
    </div>
  )
}
