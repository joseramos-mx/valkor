"use client"

import { useRef } from "react"
import Image from "next/image"
import { ArrowUpRight } from "@phosphor-icons/react"
import es, { IMAGES } from "@/content/es"
import { useReveal } from "@/lib/motion"

const t = es.industrias

export function Industrias() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  return (
    <section id="industrias" ref={root} className="bg-background py-28 text-white sm:py-36">
      <div className="mx-auto max-w-[1280px] px-6">
        <h2 data-reveal className="h2 max-w-2xl">{t.title}</h2>

        <div className="mt-16 grid gap-4 lg:grid-cols-[1.7fr_1fr]">
          <article data-reveal className="group relative min-h-[460px] overflow-hidden rounded-md border border-line">
            <Image
              src={IMAGES.mineria}
              alt={t.active.imageAlt}
              fill
              sizes="(min-width: 1024px) 800px, 100vw"
              className="object-cover grayscale transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gold/15 mix-blend-color" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />
            <div className="relative flex h-full min-h-[460px] flex-col justify-between p-8 sm:p-10">
              <span className="inline-flex w-fit items-center gap-2 rounded-sm border border-gold/50 bg-black/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                <span className="size-1.5 rounded-full bg-gold" />
                {t.active.tag}
              </span>
              <div>
                <h3 className="text-4xl tracking-tight sm:text-5xl">{t.active.title}</h3>
                <p className="mt-4 max-w-md text-base text-white/75 sm:text-lg">{t.active.text}</p>
                <a href="#contacto" className="mt-8 inline-flex items-center gap-2 text-sm text-gold hover:text-gold-soft">
                  {es.nav.cta}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </article>

          <article data-reveal data-reveal-delay={0.1} className="flex min-h-[300px] flex-col justify-between rounded-md border border-dashed border-line bg-surface p-8 sm:p-10">
            <span className="w-fit rounded-sm border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
              {t.next.tag}
            </span>
            <div>
              <h3 className="text-2xl tracking-tight sm:text-3xl">{t.next.title}</h3>
              <p className="mt-4 text-base text-muted-foreground">{t.next.text}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
