"use server"

import { z } from "zod"

const schema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre."),
  company: z.string().trim().min(2, "Escribe el nombre de tu empresa."),
  country: z.string().trim().min(2, "Escribe tu país."),
  role: z.enum(["compro", "vendo", "ambos"], { message: "Elige si compras, vendes o ambos." }),
  product: z.string().trim().min(2, "Dinos qué producto o material."),
  message: z.string().trim().max(2000, "Máximo 2000 caracteres.").optional().default(""),
  // honeypot anti-spam
  website: z.string().max(0).optional(),
})

export type ContactState = {
  status: "idle" | "success" | "error"
  errors?: Partial<Record<keyof z.infer<typeof schema>, string>>
  values?: Record<string, string>
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const raw = Object.fromEntries(
    ["name", "company", "country", "role", "product", "message", "website"].map((k) => [k, String(formData.get(k) ?? "")]),
  )
  const parsed = schema.safeParse(raw)
  if (!parsed.success) {
    const errors: ContactState["errors"] = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof z.infer<typeof schema>
      if (!errors[key]) errors[key] = issue.message
    }
    return { status: "error", errors, values: raw }
  }

  // TODO [PENDIENTE] destino del formulario (Resend u otro). Mientras tanto, se registra en la consola del servidor.
  const { website: _hp, ...lead } = parsed.data
  void _hp
  console.info("[valkor] nuevo contacto", { ...lead, at: new Date().toISOString() })

  return { status: "success" }
}
