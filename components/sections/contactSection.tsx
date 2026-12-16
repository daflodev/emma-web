"use client"

import { useState, type FormEvent } from "react"
import { MessageCircle } from "lucide-react"

// Número corporativo de WhatsApp en formato internacional, sin el signo + ni espacios.
const WHATSAPP_NUMBER = "573105617132"

export function ContactSection() {
  const [name, setName] = useState("")
  const [service, setService] = useState("Sitio Web / Landing Page")
  const [message, setMessage] = useState("")

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const cleanName = name.trim()
    const cleanMessage = message.trim()
    if (!cleanName || !cleanMessage) return

    const formattedText = [
      `Hola, equipo de *Emma Web*. Nos ponemos en contacto desde el sitio web.`,
      ``,
      `*Nombre:* ${cleanName}`,
      `*Interés:* ${service}`,
      `*Proyecto:* ${cleanMessage}`,
    ].join("\n")

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      formattedText
    )}`

    window.open(whatsappUrl, "_blank", "noopener,noreferrer")
  }

  return (
    <div className="grid min-w-0 items-start gap-5 sm:gap-6 md:grid-cols-[0.8fr_1.2fr]">
      {/* Columna izquierda */}
      <div className="min-w-0">
        <p className="mb-2 min-w-0 break-words font-mono text-[10px] uppercase tracking-[0.14em] text-[#75E4A2]">
          Contacto
        </p>
        <h2
          id="contact-title"
          className="min-w-0 break-words text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl"
        >
          Iniciemos su proyecto.
        </h2>
        <p className="mt-2 min-w-0 break-words text-sm leading-5 text-[#94ACA0]">
          Cuéntennos su objetivo; coordinamos alcance y próximos pasos por WhatsApp.
        </p>
      </div>

      {/* Columna derecha: Formulario directo a WhatsApp */}
      <form
        onSubmit={handleSubmit}
        className="min-w-0 rounded-xl border border-[#193526] bg-[#0D1B14] p-4 sm:p-6"
      >
        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor="contact-name"
              className="mb-1.5 block min-w-0 break-words text-xs font-medium text-[#E9FBF0]"
            >
              Nombre de contacto
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nombre de contacto"
              className="w-full min-w-0 rounded-lg border border-[#193526] bg-[#08110C] px-3 py-2.5 text-sm text-[#E9FBF0] placeholder:text-[#6C8579] focus:border-[#75E4A2] focus:outline-none"
            />
          </div>

          <div className="min-w-0">
            <label
              htmlFor="contact-service"
              className="mb-1.5 block min-w-0 break-words text-xs font-medium text-[#E9FBF0]"
            >
              Tipo de proyecto
            </label>
            <select
              id="contact-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full min-w-0 rounded-lg border border-[#193526] bg-[#08110C] px-3 py-2.5 text-sm text-[#E9FBF0] focus:border-[#75E4A2] focus:outline-none"
            >
              <option value="Sitio Web / Landing Page">
                Sitio Web / Landing Page
              </option>
              <option value="Plataforma Web / Sistema a Medida">
                Plataforma Web / Sistema a Medida
              </option>
              <option value="Optimización / Escalabilidad">
                Optimización / Escalabilidad
              </option>
              <option value="Otro proyecto">Otro proyecto</option>
            </select>
          </div>
        </div>

        <div className="mt-3 min-w-0">
          <label
            htmlFor="contact-message"
            className="mb-1.5 block min-w-0 break-words text-xs font-medium text-[#E9FBF0]"
          >
            Información del proyecto
          </label>
          <textarea
            id="contact-message"
            rows={3}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Objetivo y necesidades principales."
            className="w-full min-w-0 resize-y rounded-lg border border-[#193526] bg-[#08110C] px-3 py-2.5 text-sm text-[#E9FBF0] placeholder:text-[#6C8579] focus:border-[#75E4A2] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="mt-4 inline-flex min-h-11 w-full min-w-0 items-center justify-center gap-2 rounded-full bg-[#75E4A2] px-4 py-2.5 text-sm font-semibold text-[#08110C] transition-colors duration-200 hover:bg-[#96F0B9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75E4A2]"
        >
          <MessageCircle aria-hidden="true" size={17} />
          Escribir por WhatsApp
        </button>
      </form>
    </div>
  )
}