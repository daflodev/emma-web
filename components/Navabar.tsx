"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Menu, MessageCircle, X } from "lucide-react"
import { EmmaWebLogo } from "@/components/EmmaWebLogo"
import { WHATSAPP_URL } from "@/constants/whatsapp"
import { MOTION_EASE } from "@/lib/motion"

const navItems = [
  { name: "Inicio", href: "#inicio" },
  { name: "Proyectos", href: "#proyectos" },
  { name: "Servicios", href: "#servicios" },
  { name: "Metodología", href: "#proceso" },
  { name: "Nosotros", href: "#nosotros" },
  { name: "Contacto", href: "#contacto" },
]

export function NavbarVertical() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    let frame = 0

    const updateScrollState = () => {
      frame = 0
      setIsScrolled(window.scrollY > 16)
    }

    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScrollState)
    }

    updateScrollState()
    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ease-out ${
        isScrolled
          ? "border-[#1E293B] bg-[#070B12]/95"
          : "border-[#1E293B]/70 bg-[#070B12]/80"
      }`}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#38BDF8] focus:px-4 focus:py-2 focus:font-semibold focus:text-[#070B12]"
      >
        Saltar al contenido
      </a>
      <nav
        aria-label="Navegación principal"
        className="relative mx-auto flex w-full max-w-[1400px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-10 md:gap-5 md:py-3"
      >
        <a
          href="#inicio"
          aria-label="Emma Web, ir al inicio"
          className="min-w-0 max-w-[145px] md:max-w-[180px]"
          onClick={closeMenu}
        >
          <EmmaWebLogo
            src="/assets/logo-horizontal.jpeg"
            className="h-7 w-auto max-w-[145px] object-contain mix-blend-lighten md:h-9 md:max-w-[180px]"
          />
        </a>

        <div className="hidden min-w-0 flex-1 items-center justify-center gap-3 md:flex lg:gap-6">
          <div className="flex items-center gap-3 lg:gap-5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative whitespace-nowrap text-[11px] font-medium text-[#94A3B8] transition-colors duration-300 ease-out after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-[#38BDF8] after:transition-transform after:duration-300 after:ease-out hover:text-[#F1F5F9] hover:after:scale-x-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8] lg:text-sm"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-3 text-xs font-semibold text-[#070B12] transition-colors duration-300 ease-out hover:bg-[#7DD3FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8] md:inline-flex lg:px-4 lg:text-sm"
        >
          <MessageCircle aria-hidden="true" size={16} />
          <span className="hidden lg:inline">Agendar Llamada</span>
          <span className="lg:hidden">Cotizar</span>
        </a>

        <button
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#1E293B] text-[#F1F5F9] transition-colors duration-300 ease-out hover:border-[#38BDF8] hover:text-[#38BDF8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] md:hidden"
        >
          {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.28,
                ease: MOTION_EASE,
              }}
              className="absolute inset-x-4 top-full mt-2 rounded-xl border border-[#1E293B] bg-[#0D131F] p-3 sm:inset-x-6 md:hidden"
            >
              <div className="grid gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    className="flex min-h-12 min-w-0 items-center break-words rounded-lg px-3 text-sm font-medium text-[#94A3B8] transition-colors duration-300 ease-out hover:bg-[#070B12] hover:text-[#F1F5F9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
                  >
                    {item.name}
                  </a>
                ))}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-4 text-sm font-semibold text-[#070B12] transition-colors duration-300 ease-out hover:bg-[#7DD3FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                >
                  <MessageCircle aria-hidden="true" size={17} />
                  Agendar Llamada
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
