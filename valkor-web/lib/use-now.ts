"use client"

import { useSyncExternalStore } from "react"

// Un solo intervalo para todos los relojes de la página.
const listeners = new Set<() => void>()
let timer: ReturnType<typeof setInterval> | null = null

const subscribe = (cb: () => void) => {
  listeners.add(cb)
  if (!timer) timer = setInterval(() => listeners.forEach((l) => l()), 1000)
  return () => {
    listeners.delete(cb)
    if (!listeners.size && timer) { clearInterval(timer); timer = null }
  }
}

/** Segundo actual (epoch s). `null` en servidor e hidratación, para evitar errores de hidratación. */
export const useNowSeconds = () =>
  useSyncExternalStore(subscribe, () => Math.floor(Date.now() / 1000), () => null)
