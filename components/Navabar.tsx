import { ArrowDownToLine } from "lucide-react"

const navItems = [
  { name: "Sobre mí", href: "#sobre-mi" },
  { name: "Proyectos", href: "#proyectos" },
  { name: "Trayectoria", href: "#trayectoria" },
]

export function NavbarVertical() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101210]/90 backdrop-blur-xl">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-lime-300 focus:px-4 focus:py-2 focus:font-medium focus:text-[#121510]"
      >
        Saltar al contenido
      </a>
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8"
      >
        <a
          href="#inicio"
          aria-label="Daniel Flórez, ir al inicio"
          className="font-mono text-lg font-semibold tracking-tight text-white"
        >
          DF<span className="text-lime-300">.</span>
        </a>

        <div className="flex items-center gap-4 sm:gap-8">
          <div className="flex items-center gap-4 sm:gap-7">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-zinc-400 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-300 sm:text-sm"
              >
                {item.name}
              </a>
            ))}
          </div>
          <a
            href="/assets/CV-DANIEL-DUVAN-FLOREZ-PAYARES.pdf"
            download
            className="hidden items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-lime-300/60 hover:text-lime-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-300 sm:inline-flex"
          >
            CV <ArrowDownToLine aria-hidden="true" size={15} />
          </a>
        </div>
      </nav>
    </header>
  )
}
