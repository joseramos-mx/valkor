// Compartido entre servidor (layout) y cliente (preloader). Sin "use client".
export const PRELOADED_KEY = "valkor:preloaded"

/**
 * Script inline para <head>: antes del primer pintado, marca el html si el
 * preloader no debe mostrarse. Así no hay destello del telón en visitas repetidas.
 */
export const PRELOADER_INIT_SCRIPT = `try{if(sessionStorage.getItem("${PRELOADED_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-preloaded","")}catch(e){}`
