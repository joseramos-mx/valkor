"use client"

import { useActionState, useRef, useState } from "react"
import dynamic from "next/dynamic"
import { CheckCircle, PaperPlaneTilt } from "@phosphor-icons/react"
import { sendContact, type ContactState } from "@/app/actions"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import es, { CONTACT } from "@/content/es"
import { useNearViewport, useReveal } from "@/lib/motion"
import { cn } from "@/lib/utils"

const MicroSlats = dynamic(() => import("@/components/ui/micro-slats"), { ssr: false })

const t = es.contacto
const f = t.form

const field =
  "h-11 rounded-sm border-line bg-surface-2/80 text-white placeholder:text-white/30 focus-visible:border-gold focus-visible:ring-gold/30"

function Field({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={id} className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
        {label}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-[#E5484D]">
          {error}
        </p>
      )}
    </div>
  )
}

export function CtaContacto() {
  const root = useRef<HTMLElement>(null)
  const near = useNearViewport(root)
  const [formKey, setFormKey] = useState(0)
  useReveal(root)

  return (
    <section id="contacto" ref={root} className="relative isolate min-h-[90vh] overflow-hidden bg-background py-28 text-white sm:py-36">
      {/* Fondo: persianas doradas. Respaldo sin WebGL2: degradado radial dorado tenue. */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_70%,rgba(196,167,123,0.12),transparent_60%)]">
        {near && (
          <MicroSlats
            preset="tide"
            color="#3A2F1F"
            glintColor="#C4A77B"
            backgroundColor="#151414"
            slatWidth={8}
            slatHeight={22}
            gap={3}
            roundness={0.75}
            interactive
            cursorStrength={0.9}
            cursorSize={48}
            swirl={0}
            trail={1.6}
            lean={0}
            intro
          />
        )}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-ink to-transparent" />

      <div className="mx-auto max-w-[1280px] px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 data-reveal className="font-normal" style={{ fontSize: "clamp(2.75rem, 7vw, 6rem)", letterSpacing: "-0.03em", lineHeight: 1 }}>
            {t.title}
          </h2>
          <p data-reveal className="mx-auto mt-6 max-w-xl text-lg text-white/75">{t.text}</p>
        </div>

        <div data-reveal className="mx-auto mt-14 max-w-3xl rounded-md border border-line bg-ink/85 p-6 backdrop-blur-md sm:p-10">
          <ContactForm key={formKey} onReset={() => setFormKey((k) => k + 1)} />
        </div>

        {/* TODO [PENDIENTE] correo y WhatsApp */}
        <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-x-10 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
          <span>
            {t.emailLabel}:{" "}
            {CONTACT.email ? <a href={`mailto:${CONTACT.email}`} className="text-white hover:text-gold">{CONTACT.email}</a> : t.pending}
          </span>
          <span>
            {t.whatsappLabel}:{" "}
            {CONTACT.whatsapp && CONTACT.whatsappHref ? <a href={CONTACT.whatsappHref} className="text-white hover:text-gold">{CONTACT.whatsapp}</a> : t.pending}
          </span>
        </div>
      </div>
    </section>
  )
}

function ContactForm({ onReset }: { onReset: () => void }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" })
  const err = state.status === "error" ? state.errors ?? {} : {}
  const v = state.status === "error" ? state.values ?? {} : {}
  const aria = (k: keyof typeof err) =>
    err[k] ? { "aria-invalid": true as const, "aria-describedby": `${k}-error` } : {}

  return (
    <>
  {state.status === "success" ? (
    <div className="flex flex-col items-center py-10 text-center" role="status">
      <CheckCircle size={48} weight="light" className="text-gold" />
      <p className="mt-6 max-w-md text-lg">{f.success}</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 hover:text-gold"
      >
        {f.again}
      </button>
    </div>
  ) : (
    <form action={action} noValidate className="grid gap-6 sm:grid-cols-2">
      <Field id="name" label={f.name} error={err.name}>
        <Input id="name" name="name" autoComplete="name" defaultValue={v.name} className={field} {...aria("name")} />
      </Field>
      <Field id="company" label={f.company} error={err.company}>
        <Input id="company" name="company" autoComplete="organization" defaultValue={v.company} className={field} {...aria("company")} />
      </Field>
      <Field id="country" label={f.country} error={err.country}>
        <Input id="country" name="country" autoComplete="country-name" defaultValue={v.country} className={field} {...aria("country")} />
      </Field>
      <Field id="role" label={f.role} error={err.role}>
        <Select name="role" defaultValue={v.role || undefined}>
          <SelectTrigger id="role" className={cn(field, "w-full data-[size=default]:h-11")} {...aria("role")}>
            <SelectValue placeholder={f.rolePlaceholder} />
          </SelectTrigger>
          <SelectContent className="dark border-line bg-surface text-white">
            {f.roles.map((r) => (
              <SelectItem key={r.value} value={r.value}>
                {r.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field id="product" label={f.product} error={err.product} className="sm:col-span-2">
        <Input id="product" name="product" defaultValue={v.product} className={field} {...aria("product")} />
      </Field>
      <Field id="message" label={f.message} error={err.message} className="sm:col-span-2">
        <Textarea id="message" name="message" rows={5} defaultValue={v.message} className={cn(field, "h-auto min-h-32 py-3")} {...aria("message")} />
      </Field>
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="flex flex-col-reverse gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#E5484D]" aria-live="polite">
          {state.status === "error" ? f.error : ""}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-gold px-8 text-sm text-black transition-colors hover:bg-gold-soft disabled:opacity-60"
        >
          {pending ? f.sending : f.submit}
          <PaperPlaneTilt size={16} />
        </button>
      </div>
    </form>
  )}
    </>
  )
}
