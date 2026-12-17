"use client"

import { useState, type FormEvent, type ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowUpRight,
  ChevronDown,
  GitBranch,
  Mail,
  MapPin,
  MessageCircle,
  Music2,
} from "lucide-react"

const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

// Configura aquí tus datos reales de Emma Web
const WHATSAPP_DISPLAY = "+57 300 000 0000"
const WHATSAPP_RAW = "573000000000" // Solo dígitos, con indicativo de país (57)
const CONTACT_EMAIL = "hola@emmaweb.co"
const LOCATION_LABEL = "Cartagena, Colombia"

// Déjalos en "" para ocultarlos hasta que quieras mostrarlos
const INSTAGRAM_HANDLE = "" // ej: "@emmaweb.co"
const INSTAGRAM_URL = ""
const TIKTOK_HANDLE = "" // ej: "@emmaweb.co"
const TIKTOK_URL = ""
const GITHUB_HANDLE = "" // ej: "danielflorez"
const GITHUB_URL = ""

const PROJECT_TYPES = [
  "Landing page o sitio corporativo",
  "Tienda online / E-commerce",
  "Software o dashboard a medida (TMS, ERP)",
  "Plataforma SaaS multi-tenant",
  "Rediseño / optimización de rendimiento",
  "Otro proyecto",
]

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  )
}

interface ContactChannel {
  id: string
  label: string
  value: string
  href?: string
  external?: boolean
  icon: ReactNode
}

function buildWhatsAppUrl(message: string) {
  const digits = WHATSAPP_RAW.replace(/\D/g, "")
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

export function ContactSection() {
  const reduce = useReducedMotion()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [projectType, setProjectType] = useState("")
  const [message, setMessage] = useState("")
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null)

  const channels: ContactChannel[] = [
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: WHATSAPP_DISPLAY,
      href: buildWhatsAppUrl(
        "Hola Daniel, quiero conversar sobre un proyecto con Emma Web."
      ),
      external: true,
      icon: <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />,
    },
    ...(CONTACT_EMAIL
      ? [
          {
            id: "email",
            label: "Correo",
            value: CONTACT_EMAIL,
            href: `mailto:${CONTACT_EMAIL}`,
            icon: <Mail className="h-[18px] w-[18px]" aria-hidden="true" />,
          },
        ]
      : []),
    ...(INSTAGRAM_HANDLE && INSTAGRAM_URL
      ? [
          {
            id: "instagram",
            label: "Instagram",
            value: INSTAGRAM_HANDLE,
            href: INSTAGRAM_URL,
            external: true,
            icon: <InstagramIcon />,
          },
        ]
      : []),
    ...(TIKTOK_HANDLE && TIKTOK_URL
      ? [
          {
            id: "tiktok",
            label: "TikTok",
            value: TIKTOK_HANDLE,
            href: TIKTOK_URL,
            external: true,
            icon: <Music2 className="h-[18px] w-[18px]" aria-hidden="true" />,
          },
        ]
      : []),
    ...(GITHUB_HANDLE && GITHUB_URL
      ? [
          {
            id: "github",
            label: "GitHub",
            value: GITHUB_HANDLE,
            href: GITHUB_URL,
            external: true,
            icon: <GitBranch className="h-[18px] w-[18px]" aria-hidden="true" />,
          },
        ]
      : []),
    {
      id: "location",
      label: "Ubicación",
      value: LOCATION_LABEL,
      icon: <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />,
    },
  ]

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const lines = [
      "Hola Daniel, vengo desde la web de Emma Web.",
      `Nombre: ${name.trim()}`,
      email.trim() ? `Correo: ${email.trim()}` : null,
      projectType ? `Tipo de proyecto: ${projectType}` : null,
      message.trim() ? `Mensaje: ${message.trim()}` : null,
    ].filter(Boolean)

    const url = buildWhatsAppUrl(lines.join("\n"))
    setLastWhatsAppUrl(url)
    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="scroll-mt-20 border-t border-[#1E293B] py-12 sm:py-16 lg:py-20"
    >
      {/* Encabezado */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: reduce ? 0 : 0.55, ease: MOTION_EASE }}
        className="max-w-2xl"
      >
        <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
          <span
            aria-hidden="true"
            className="h-px w-5 bg-[#38BDF8]/70"
          />
          Contacto
        </p>

        <h2
          id="contacto-heading"
          className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-[#F1F5F9] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
        >
          Conversemos sobre tu{" "}
          <span className="text-[#38BDF8] underline decoration-[#38BDF8]/70 decoration-2 underline-offset-[6px]">
            proyecto
          </span>
        </h2>

        <p className="mt-3 text-sm leading-6 text-[#94A3B8] sm:text-base">
          Cuéntanos tu idea y te respondemos con un plan claro, tiempos y
          presupuesto.
        </p>
      </motion.div>

      {/* Grilla 12 columnas aprovechando todo el ancho */}
      <div className="mt-8 grid grid-cols-1 items-start gap-5 lg:mt-10 lg:grid-cols-12 lg:gap-7">
        {/* Columna izquierda: tarjetas de canales */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{
            duration: reduce ? 0 : 0.55,
            delay: reduce ? 0 : 0.06,
            ease: MOTION_EASE,
          }}
          className="flex min-w-0 flex-col gap-3 lg:col-span-5"
        >
          {channels.map((channel) => {
            const cardClasses =
              "group flex w-full min-w-0 items-center justify-between gap-3 rounded-2xl border border-[#1E293B] bg-[#0D131F] px-4 py-3.5 transition-colors duration-200 sm:px-5 sm:py-4"

            const inner = (
              <>
                <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#1E293B] bg-[#070B12] text-[#38BDF8] transition-colors duration-200 group-hover:border-[#38BDF8]/40">
                    {channel.icon}
                  </span>

                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#94A3B8]">
                      {channel.label}
                    </p>
                    <p className="truncate text-sm font-semibold text-[#F1F5F9] sm:text-[15px]">
                      {channel.value}
                    </p>
                  </div>
                </div>

                {channel.href && (
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#94A3B8]/70 transition-colors duration-200 group-hover:text-[#38BDF8]"
                  />
                )}
              </>
            )

            if (!channel.href) {
              return (
                <div key={channel.id} className={cardClasses}>
                  {inner}
                </div>
              )
            }

            return (
              <a
                key={channel.id}
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className={`${cardClasses} hover:border-[#38BDF8]/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]`}
              >
                {inner}
              </a>
            )
          })}
        </motion.div>

        {/* Columna derecha: formulario conectado a WhatsApp */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{
            duration: reduce ? 0 : 0.55,
            delay: reduce ? 0 : 0.12,
            ease: MOTION_EASE,
          }}
          className="min-w-0 rounded-2xl border border-[#1E293B] bg-[#0D131F] p-5 sm:p-7 lg:col-span-7 lg:p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              <div className="min-w-0">
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-xs font-medium text-[#F1F5F9]/90"
                >
                  Nombre
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Tu nombre"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-12 w-full rounded-xl border border-[#1E293B] bg-[#070B12] px-4 text-sm text-[#F1F5F9] placeholder:text-[#94A3B8]/60 transition-colors duration-200 focus:border-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/20"
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-xs font-medium text-[#F1F5F9]/90"
                >
                  Correo
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 w-full rounded-xl border border-[#1E293B] bg-[#070B12] px-4 text-sm text-[#F1F5F9] placeholder:text-[#94A3B8]/60 transition-colors duration-200 focus:border-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/20"
                />
              </div>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="contact-type"
                className="mb-2 block text-xs font-medium text-[#F1F5F9]/90"
              >
                Tipo de proyecto
              </label>
              <div className="relative">
                <select
                  id="contact-type"
                  name="projectType"
                  required
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="h-12 w-full appearance-none rounded-xl border border-[#1E293B] bg-[#070B12] pl-4 pr-11 text-sm text-[#F1F5F9] transition-colors duration-200 invalid:text-[#94A3B8]/70 focus:border-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/20"
                >
                  <option value="" disabled className="bg-[#070B12] text-[#94A3B8]">
                    Selecciona una opción
                  </option>
                  {PROJECT_TYPES.map((type) => (
                    <option
                      key={type}
                      value={type}
                      className="bg-[#070B12] text-[#F1F5F9]"
                    >
                      {type}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
                />
              </div>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="contact-message"
                className="mb-2 block text-xs font-medium text-[#F1F5F9]/90"
              >
                Mensaje
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                placeholder="Cuéntame sobre tu proyecto, objetivos y tiempos estimados..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full resize-y rounded-xl border border-[#1E293B] bg-[#070B12] px-4 py-3 text-sm leading-6 text-[#F1F5F9] placeholder:text-[#94A3B8]/60 transition-colors duration-200 focus:border-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/20"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#38BDF8] px-5 text-sm font-semibold text-[#070B12] transition-colors duration-200 hover:bg-[#7DD3FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
            >
              <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
              Enviar por WhatsApp
            </button>

            <p className="text-center text-xs text-[#94A3B8]">
              Al enviar se abre WhatsApp con tu mensaje listo. Te respondemos
              por ahí.
            </p>

            {lastWhatsAppUrl && (
              <p
                role="status"
                className="rounded-xl border border-[#1E293B] bg-[#070B12]/80 px-3.5 py-2.5 text-center text-xs text-[#94A3B8]"
              >
                Mensaje preparado. Si WhatsApp no se abrió automáticamente,{" "}
                <a
                  href={lastWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#38BDF8] underline underline-offset-4 hover:text-[#7DD3FC]"
                >
                  ábrelo aquí
                </a>
                .
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  )
}