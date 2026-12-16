"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { EmmaWebLogo } from "@/components/EmmaWebLogo"

const navItems = [
  { name: "Servicios", href: "#servicios" },
  { name: "Casos de Éxito", href: "#proyectos" },
  { name: "Metodología", href: "#proceso" },
  { name: "Nosotros", href: "#nosotros" },
  { name: "FAQ", href: "#faq" },
  { name: "Contacto", href: "#contacto" },
]

export function NavbarVertical() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[#193526] bg-[#08110C]/95 backdrop-blur-xl">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#75E4A2] focus:px-4 focus:py-2 focus:font-semibold focus:text-[#08110C]"
      >
        Saltar al contenido
      </a>
      <nav
        aria-label="Navegación principal"
        className="relative mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 md:gap-6 md:py-3"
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

        <div className="hidden min-w-0 items-center gap-5 md:flex lg:gap-7">
          <div className="flex items-center gap-4 lg:gap-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[11px] font-medium text-[#94ACA0] transition-colors duration-200 hover:text-[#E9FBF0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75E4A2] lg:text-sm"
              >
                {item.name}
              </a>
            ))}
          </div>
          <a
            href="#contacto"
            className="inline-flex min-h-10 shrink-0 items-center rounded-full bg-[#75E4A2] px-3 text-xs font-semibold text-[#08110C] transition-colors duration-200 hover:bg-[#96F0B9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75E4A2] lg:px-4 lg:text-sm"
          >
            Cotizar proyecto
          </a>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#193526] text-[#E9FBF0] transition-colors duration-200 hover:border-[#75E4A2] hover:text-[#75E4A2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75E4A2] md:hidden"
        >
          {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>

        {menuOpen && (
          <div
            id="mobile-navigation"
            className="absolute inset-x-4 top-full mt-2 rounded-xl border border-[#193526] bg-[#0D1B14] p-3 shadow-none sm:inset-x-6 md:hidden"
          >
            <div className="grid gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="min-h-11 min-w-0 break-words rounded-lg px-3 py-2.5 text-sm font-medium text-[#94ACA0] transition-colors duration-200 hover:bg-[#08110C] hover:text-[#E9FBF0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#75E4A2]"
                >
                  {item.name}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={closeMenu}
                className="mt-1 inline-flex min-h-11 items-center justify-center rounded-full bg-[#75E4A2] px-4 text-sm font-semibold text-[#08110C] transition-colors duration-200 hover:bg-[#96F0B9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75E4A2]"
              >
                Cotizar
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
