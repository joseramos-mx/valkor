"use client"

import { useSyncExternalStore } from "react"
import { isValidFx, type FxPayload } from "@/lib/fx-shared"

export type FxState = {
  data: FxPayload | null
  /** true si el dato viene de localStorage y la API no respondió */
  stale: boolean
}

const KEY = "valkor:fx"
const REFRESH_MS = 15 * 60 * 1000

let state: FxState = { data: null, stale: false }
const listeners = new Set<() => void>()
let started = false
let timer: ReturnType<typeof setInterval> | null = null

const emit = (next: FxState) => {
  state = next
  listeners.forEach((l) => l())
}

const load = async () => {
  try {
    const r = await fetch("/api/fx", { cache: "no-store" })
    if (!r.ok) throw new Error(String(r.status))
    const j = (await r.json()) as FxPayload
    if (!isValidFx(j)) throw new Error("shape")
    localStorage.setItem(KEY, JSON.stringify(j))
    emit({ data: j, stale: false })
  } catch {
    // Último recurso: el último valor bueno guardado, marcado como desactualizado
    if (state.data) emit({ data: state.data, stale: true })
  }
}

const onVisible = () => { if (!document.hidden) load() }

const start = () => {
  if (started) return
  started = true
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null")
    if (isValidFx(saved)) state = { data: saved, stale: false }
  } catch { /* nada guardado */ }
  load()
  timer = setInterval(load, REFRESH_MS)
  document.addEventListener("visibilitychange", onVisible)
}

const subscribe = (cb: () => void) => {
  listeners.add(cb)
  start()
  return () => {
    listeners.delete(cb)
    if (!listeners.size) {
      started = false
      if (timer) clearInterval(timer)
      timer = null
      document.removeEventListener("visibilitychange", onVisible)
    }
  }
}

const SERVER: FxState = { data: null, stale: false }

export const useFx = () => useSyncExternalStore(subscribe, () => state, () => SERVER)
