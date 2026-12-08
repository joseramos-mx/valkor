/**
 * Arrastrar para girar el globo con mouse o dedo.
 * Modifica `rotation` en sitio y avisa al empezar y terminar.
 */
export function attachDrag(
  canvas: HTMLCanvasElement,
  rotation: [number, number],
  { onStart, onMove, onEnd }: { onStart: () => void; onMove: () => void; onEnd: () => void },
) {
  const onPointerDown = (e: PointerEvent) => {
    onStart()
    canvas.setPointerCapture(e.pointerId)
    const sx = e.clientX
    const sy = e.clientY
    const start: [number, number] = [rotation[0], rotation[1]]
    const move = (m: PointerEvent) => {
      rotation[0] = start[0] + (m.clientX - sx) * 0.4
      rotation[1] = Math.max(-60, Math.min(60, start[1] - (m.clientY - sy) * 0.4))
      onMove()
    }
    const up = () => {
      canvas.removeEventListener("pointermove", move)
      canvas.removeEventListener("pointerup", up)
      canvas.removeEventListener("pointercancel", up)
      onEnd()
    }
    canvas.addEventListener("pointermove", move)
    canvas.addEventListener("pointerup", up)
    canvas.addEventListener("pointercancel", up)
  }
  canvas.addEventListener("pointerdown", onPointerDown)
  return () => canvas.removeEventListener("pointerdown", onPointerDown)
}
