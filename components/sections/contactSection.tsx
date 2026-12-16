"use client"

import { useState, type FormEvent } from "react"
import { MessageCircle } from "lucide-react"

// Reemplaza con tu número de WhatsApp en formato internacional (57 + tus 10 dígitos, sin + ni espacios)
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
      `Hola Daniel, vengo desde la web de *Emma Web*.`,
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
    <div className="grid items-start gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
      {/* Columna izquierda */}
      <div>
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-[#75E4A2]">
          Contacto
        </p>
        <h2
          id="contact-title"
          className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl"
        >
          Hagamos realidad tu próximo proyecto.
        </h2>
        <p className="mt-5 text-base leading-7 text-[#94ACA0]">
          En Emma Web ayudamos a empresas y emprendedores a cotizar e iniciar
          proyectos digitales. Cuéntame qué necesita tu negocio y conversarás
          directamente con Daniel Flórez por WhatsApp, desde la primera idea
          hasta la entrega.
        </p>
      </div>

      {/* Columna derecha: Formulario directo a WhatsApp */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#193526] bg-[#0D1B14] p-6 sm:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-xs font-medium text-[#E9FBF0]"
            >
              Nombre
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre"
              className="w-full rounded-xl border border-[#193526] bg-[#08110C] px-4 py-3 text-sm text-[#E9FBF0] placeholder:text-[#6C8579] focus:border-[#75E4A2] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-service"
              className="mb-2 block text-xs font-medium text-[#E9FBF0]"
            >
              Tipo de proyecto
            </label>
            <select
              id="contact-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-xl border border-[#193526] bg-[#08110C] px-4 py-3 text-sm text-[#E9FBF0] focus:border-[#75E4A2] focus:outline-none"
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

        <div className="mt-5">
          <label
            htmlFor="contact-message"
            className="mb-2 block text-xs font-medium text-[#E9FBF0]"
          >
            Mensaje
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Cuéntame brevemente sobre tu negocio y el proyecto que tienes en mente."
            className="w-full resize-y rounded-xl border border-[#193526] bg-[#08110C] px-4 py-3 text-sm text-[#E9FBF0] placeholder:text-[#6C8579] focus:border-[#75E4A2] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#75E4A2] px-6 py-3.5 text-sm font-semibold text-[#08110C] transition-colors hover:bg-[#96F0B9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75E4A2]"
        >
          <MessageCircle aria-hidden="true" size={17} />
          Enviar consulta por WhatsApp
        </button>
      </form>
    </div>
  )
}