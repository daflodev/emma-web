import { ArrowUpRight } from "lucide-react"
import { TechLogos } from "@/components/tech-logos"
import { ProjectsSection } from "@/components/sections/projects-section"
import { HeroSection } from "@/components/sections/hero-sections"
import { NavbarVertical } from "@/components/Navabar"
import { ContactSection } from "@/components/sections/contactSection"
import { Timeline } from "@/components/sections/TimeLine"

const sectionHeadingClass =
  "text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#101210] text-white selection:bg-lime-300/30 selection:text-white">
      <NavbarVertical />

      <main id="contenido" className="mx-auto max-w-7xl px-5 sm:px-8">
        <HeroSection />

        <section
          id="sobre-mi"
          aria-labelledby="about-title"
          className="scroll-mt-24 border-t border-white/10 py-20 sm:py-28"
        >
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-lime-200">
                Perfil
              </p>
              <h2 id="about-title" className={sectionHeadingClass}>
                Ingeniería con contexto de producto.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-7 text-zinc-400">
              <p>
                En cinco años de experiencia he evolucionado desde el desarrollo
                frontend hasta construir soluciones Full-Stack y trabajar de
                manera independiente. Me interesa entender el problema antes de
                elegir la solución: quién usa el producto, qué necesita hacer y
                qué debe funcionar de forma confiable.
              </p>
              <p>
                He trabajado en interfaces, herramientas administrativas y
                plataformas web para negocios. Aporto atención al detalle en la
                experiencia de usuario y una perspectiva integral del producto,
                desde la interfaz hasta los datos y la lógica que la sostienen.
              </p>
              <p className="text-sm text-zinc-500">
                Mi recorrido incluye experiencia en LSV-Tech y desarrollo
                independiente, además de formación como Tecnólogo en Análisis y
                Desarrollo de Sistemas de Información.
              </p>
              <a
                href="#trayectoria"
                className="inline-flex items-center gap-2 pt-1 text-sm font-medium text-lime-200 transition-colors hover:text-lime-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-300"
              >
                Ver trayectoria
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            </div>
          </div>

          <div className="mt-16 border-t border-white/10 pt-8">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="text-lg font-medium text-white">Stack principal</h3>
              <p className="text-sm text-zinc-500">
                Herramientas utilizadas en productos y proyectos recientes.
              </p>
            </div>
            <TechLogos />
          </div>
        </section>

        <section
          id="proyectos"
          aria-labelledby="projects-title"
          className="scroll-mt-24 border-t border-white/10 py-20 sm:py-28"
        >
          <div className="mb-12 grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:items-end md:gap-20">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-lime-200">
                Trabajo seleccionado
              </p>
              <h2 id="projects-title" className={sectionHeadingClass}>
                Casos de estudio
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-zinc-400">
              Cada proyecto empieza con una necesidad concreta. Aquí comparto
              el problema, el enfoque de desarrollo y el impacto funcional,
              distinguiendo los resultados descritos de métricas que no han
              sido publicadas.
            </p>
          </div>
          <ProjectsSection />
        </section>

        <section
          id="trayectoria"
          aria-labelledby="career-title"
          className="scroll-mt-24 border-t border-white/10 py-20 sm:py-28"
        >
          <div className="mb-12 grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:items-end md:gap-20">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-lime-200">
                Experiencia
              </p>
              <h2 id="career-title" className={sectionHeadingClass}>
                Trayectoria profesional
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-zinc-400">
              Una progresión desde el desarrollo de interfaces hasta una
              participación Full-Stack y la construcción independiente de
              productos web.
            </p>
          </div>
          <Timeline />
        </section>

        <section
          id="contacto"
          aria-labelledby="contact-title"
          className="scroll-mt-24 border-t border-white/10 py-20 sm:py-28"
        >
          <ContactSection />
        </section>

        <footer className="flex flex-col gap-3 border-t border-white/10 py-7 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Daniel Flórez</p>
          <p>Desarrollador Full-Stack · Producto web</p>
        </footer>
      </main>
    </div>
  )
}
