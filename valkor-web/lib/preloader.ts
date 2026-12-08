"use client"

import { useSyncExternalStore } from "react"
import { PRELOADED_KEY } from "./preloader-shared"

/**
 * Estado global del preloader. El hero espera a que termine para animar su entrada.
 * Ya está «listo» si el script inline del layout marcó <html data-preloaded>
 * (preloader visto en esta sesión o movimiento reducido).
 */

let done: boolean | null = null
const listeners = new Set<() => void>()

const read = () => {
  if (done === null) done = document.documentElement.hasAttribute("data-preloaded")
  return done
}

export function markPreloaderDone() {
  if (read()) return
  done = true
  try { sessionStorage.setItem(PRELOADED_KEY, "1") } catch {}
  listeners.forEach((l) => l())
}

export function usePreloaderDone() {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => { listeners.delete(cb) } },
    read,
    () => false,
  )
}
