import { EmmaWebLogo } from "@/components/EmmaWebLogo"

const navItems = [
  { name: "Servicios", href: "#servicios" },
  { name: "Proyectos", href: "#proyectos" },
  { name: "Proceso", href: "#proceso" },
  { name: "Sobre mí", href: "#sobre-mi" },
  { name: "Trayectoria", href: "#trayectoria" },
  { name: "Contacto", href: "#contacto" },
]

export function NavbarVertical() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#193526] bg-[#08110C]/90 backdrop-blur-xl">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#75E4A2] focus:px-4 focus:py-2 focus:font-semibold focus:text-[#08110C]"
      >
        Saltar al contenido
      </a>
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8"
      >
        <a
          href="#inicio"
          aria-label="Emma Web, ir al inicio"
          className="text-lg"
        >
          <EmmaWebLogo src="/assets/logo-horizontal.jpeg" className="h-9 w-auto" />
        </a>

        <div className="flex min-w-0 items-center gap-4 sm:gap-8">
          <div className="flex min-w-0 items-center gap-4 overflow-x-auto sm:gap-7">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 whitespace-nowrap text-xs font-medium text-[#94ACA0] transition-colors hover:text-[#E9FBF0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75E4A2] sm:text-sm"
              >
                {item.name}
              </a>
            ))}
          </div>
          <a
            href="#contacto"
            className="hidden items-center rounded-full bg-[#75E4A2] px-4 py-2 text-sm font-semibold text-[#08110C] transition-colors hover:bg-[#96F0B9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75E4A2] sm:inline-flex"
          >
            Cotizar proyecto
          </a>
        </div>
      </nav>
    </header>
  )
}
