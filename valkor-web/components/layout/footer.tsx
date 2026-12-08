import { ArrowUpRight, Asterisk, GlobeHemisphereWest } from "@phosphor-icons/react/dist/ssr"
import es, { CONTACT } from "@/content/es"
import { FxAttribution } from "./fx-ticker"
import { Monogram } from "./logo"

const f = es.footer

/** Botón de enlace con borde y caja de flecha (estilo del footer) */
function ArrowLink({ href, label, external = false }: { href: string; label: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group inline-flex h-10 items-center gap-3 border border-white/25 pl-3 pr-1.5 font-mono text-[13px] uppercase tracking-wider text-white transition-colors hover:border-gold hover:text-gold"
    >
      {label}
      <span className="grid size-7 place-items-center bg-white text-black transition-colors group-hover:bg-gold">
        <ArrowUpRight size={14} weight="bold" className="transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
      </span>
    </a>
  )
}

function Label({ children }: { children: string }) {
  return <p className="font-mono text-[13px] uppercase tracking-wider text-white/40">{children}:</p>
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="border-t border-line" />

        <div className="grid gap-14 py-16 sm:py-20 md:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] lg:gap-10">
          {/* Contacto */}
          <div>
            <Label>{f.columns.contacto}</Label>
            <p className="mt-8 max-w-sm font-mono text-[13px] uppercase leading-relaxed tracking-wider text-white/85">
              {f.pitch}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ArrowLink href="#contacto" label={f.formLink} />
              {/* TODO [PENDIENTE] correo y WhatsApp: se muestran solos cuando existan en CONTACT */}
              {CONTACT.email && <ArrowLink href={`mailto:${CONTACT.email}`} label={es.contacto.emailLabel} />}
              {CONTACT.whatsappHref && <ArrowLink href={CONTACT.whatsappHref} label="WhatsApp" external />}
            </div>
          </div>

          {/* Secciones (en lugar de redes, que aún no existen) */}
          {/* TODO [PENDIENTE] redes sociales de Valkor, si las habrá */}
          <div>
            <Label>{f.columns.secciones}</Label>
            <ul className="mt-8 flex flex-col items-start gap-2.5">
              {f.links.map((l) => (
                <li key={l.href}>
                  <ArrowLink href={l.href} label={l.label} />
                </li>
              ))}
            </ul>
          </div>

          {/* Marca: monograma original + ficha */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-stretch md:col-span-2 lg:col-span-1">
            <div className="relative flex min-h-[200px] items-center justify-center border border-line px-8 py-10 sm:w-[260px]">
              <div className="absolute right-3 top-3 flex items-center gap-1.5 text-gold">
                <Asterisk size={18} weight="bold" />
                <GlobeHemisphereWest size={18} />
              </div>
              <Monogram className="w-full max-w-[200px]" />
            </div>
            <div className="flex flex-col border border-line font-mono text-[12px] uppercase tracking-wider sm:w-[280px]">
              <p className="border-b border-line px-5 py-4 text-center text-white/85">{f.card.title}</p>
              <p className="flex flex-1 items-center justify-center px-5 py-6 text-center leading-relaxed text-white/60">
                {f.card.text}
              </p>
              <p className="bg-gold px-5 py-3 text-center text-black">{f.copyright}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-6 font-mono text-[12px] uppercase tracking-wider text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span>{f.rights}</span>
          <span className="flex items-center gap-4">
            <FxAttribution className="normal-case tracking-normal" />
            <span aria-hidden className="flex gap-1">
              <span className="size-2.5 bg-gold" />
              <span className="size-2.5 bg-white/70" />
            </span>
          </span>
        </div>
      </div>
    </footer>
  )
}
