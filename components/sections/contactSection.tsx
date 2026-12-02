"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Send, CheckCircle2, AlertCircle } from "lucide-react"
import { sendContactEmail } from "@/app/actions/contact"

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")

  const handleAction = async (formData: FormData) => {
    setIsSubmitting(true)
    setStatus("idle")

    try {
      const response = await sendContactEmail(formData)

      if (response.success) {
        setStatus("success")
        setTimeout(() => setStatus("idle"), 5000)
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
      <div>
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-lime-200">
          Contacto
        </p>
        <h2
          id="contact-title"
          className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl"
        >
          Hablemos de lo que sigue.
        </h2>
        <p className="mt-5 max-w-md text-base leading-7 text-zinc-400">
          Estoy abierto a conversar sobre oportunidades Full-Stack y productos
          digitales. Cuéntame qué necesita tu equipo y cómo puedo aportar.
        </p>
      </div>

      <motion.form
        action={handleAction}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
        className="space-y-5 rounded-2xl border border-white/10 bg-[#171a16] p-5 sm:p-7"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-zinc-200">
              Nombre
            </label>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              placeholder="Tu nombre"
              required
              className="h-11 border-white/10 bg-[#101210] text-white placeholder:text-zinc-600 focus-visible:ring-lime-300"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-zinc-200">
              Correo electrónico
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="tu@empresa.com"
              required
              className="h-11 border-white/10 bg-[#101210] text-white placeholder:text-zinc-600 focus-visible:ring-lime-300"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-medium text-zinc-200">
            Mensaje
          </label>
          <Textarea
            id="message"
            name="message"
            placeholder="Cuéntame brevemente sobre la oportunidad o el proyecto."
            rows={5}
            required
            className="resize-y border-white/10 bg-[#101210] text-white placeholder:text-zinc-600 focus-visible:ring-lime-300"
          />
        </div>

        {status === "error" && (
          <p
            role="alert"
            className="flex items-center gap-2 rounded-lg border border-red-400/20 bg-red-400/[0.06] p-3 text-sm text-red-200"
          >
            <AlertCircle aria-hidden="true" size={16} />
            No se pudo enviar el mensaje. Inténtalo nuevamente.
          </p>
        )}

        {status === "success" && (
          <p
            role="status"
            className="flex items-center gap-2 rounded-lg border border-lime-300/20 bg-lime-300/[0.06] p-3 text-sm text-lime-200"
          >
            <CheckCircle2 aria-hidden="true" size={16} />
            Mensaje enviado. Gracias por contactarme.
          </p>
        )}

        <Button
          type="submit"
          disabled={isSubmitting || status === "success"}
          className="h-12 w-full rounded-full bg-lime-300 font-semibold text-[#121510] transition-colors hover:bg-lime-200 disabled:bg-lime-300/50"
        >
          <Send aria-hidden="true" className="mr-2 h-4 w-4" />
          {isSubmitting ? "Enviando…" : "Enviar mensaje"}
        </Button>
      </motion.form>
    </div>
  )
}
