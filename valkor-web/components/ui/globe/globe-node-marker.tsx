import type { Ref } from "react"
import type { GlobeNode } from "./types"

/** Marcador HTML sobre el canvas; el globo lo posiciona por transform en cada cuadro */
export function GlobeNodeMarker({ node, ref }: { node: GlobeNode; ref: Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      className={`pointer-events-none absolute left-0 top-0 flex items-center opacity-0 transition-opacity duration-300 ${node.labelTop ? "flex-col-reverse" : "flex-col"}`}
    >
      <div
        className={
          node.emphasis
            ? "flex size-14 items-center justify-center rounded-full bg-gold text-black shadow-[0_0_40px_rgba(196,167,123,0.45)]"
            : "flex size-12 items-center justify-center rounded-full border border-gold/60 bg-black/80 text-gold backdrop-blur"
        }
      >
        {node.icon}
      </div>
      <span className="my-2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
        {node.label}
      </span>
    </div>
  )
}
