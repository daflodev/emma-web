import { ArrowDown, ArrowUpRight, Download } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="grid min-h-[calc(100svh-73px)] items-center gap-12 py-16 md:grid-cols-[1.25fr_0.75fr] md:py-24"
    >
      <div>
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#75E4A2]/20 bg-[#75E4A2]/[0.06] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#75E4A2]">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#75E4A2]" />
          AGENCIA DE DESARROLLO WEB · CARTAGENA & REMOTO
        </p>

        <h1
          id="hero-title"
          className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] text-[#E9FBF0] sm:text-6xl lg:text-7xl"
        >
          Desarrollo soluciones digitales para que tu negocio{" "}
          <span className="text-[#75E4A2]">avance mejor.</span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-7 text-[#94ACA0] sm:text-lg sm:leading-8">
          Emma Web es una agencia de desarrollo web y productos digitales,
          dirigida por Daniel Flórez, con 5 años de experiencia creando
          plataformas a medida, sistemas operativos y sitios de alto rendimiento.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#proyectos"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#75E4A2] px-5 py-3 text-sm font-semibold text-[#08110C] transition-transform hover:-translate-y-0.5 hover:bg-[#96F0B9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75E4A2]"
          >
            Explorar casos de estudio
            <ArrowDown aria-hidden="true" size={16} />
          </a>
          <a
            href="#contacto"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#193526] px-5 py-3 text-sm font-medium text-[#E9FBF0] transition-colors hover:border-[#96F0B9]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75E4A2]"
          >
            Hablemos
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
          <a
            href="/assets/CV-DANIEL-DUVAN-FLOREZ-PAYARES.pdf"
            download
            className="inline-flex min-h-12 items-center gap-2 px-3 py-3 text-sm font-medium text-[#94ACA0] transition-colors hover:text-[#E9FBF0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75E4A2] sm:hidden"
          >
            Descargar CV
            <Download aria-hidden="true" size={15} />
          </a>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#193526] pt-5 font-mono text-xs uppercase tracking-wider text-[#6C8579]">
          <span>Plataformas a medida</span>
          <span aria-hidden="true" className="text-[#75E4A2]">/</span>
          <span>Sistemas operativos</span>
          <span aria-hidden="true" className="text-[#75E4A2]">/</span>
          <span>Alto rendimiento</span>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-sm md:max-w-none">
        <div className="rounded-[1.5rem] border border-[#193526] bg-[#0D1B14] p-6 shadow-[0_0_36px_rgba(117,228,162,0.08)] sm:p-8">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-[#75E4A2] shadow-[0_0_12px_rgba(117,228,162,0.65)]"
            />
            <p className="text-sm font-medium text-[#75E4A2]">
              Disponibles para nuevos proyectos
            </p>
          </div>

          <div className="mt-8 divide-y divide-[#193526]">
            <div className="grid grid-cols-[7.5rem_1fr] gap-4 py-5 first:pt-0">
              <p className="text-xl font-semibold tracking-tight text-[#E9FBF0]">5+ años</p>
              <p className="text-sm leading-6 text-[#94ACA0]">
                Experiencia en ingeniería web
              </p>
            </div>
            <div className="grid grid-cols-[7.5rem_1fr] gap-4 py-5">
              <p className="text-xl font-semibold tracking-tight text-[#E9FBF0]">Full-Stack</p>
              <p className="text-sm leading-6 text-[#94ACA0]">
                Arquitectura escalable de extremo a extremo
              </p>
            </div>
            <div className="grid grid-cols-[7.5rem_1fr] gap-4 py-5 last:pb-0">
              <p className="text-xl font-semibold tracking-tight text-[#E9FBF0]">100% a medida</p>
              <p className="text-sm leading-6 text-[#94ACA0]">
                Sistemas operativos, SaaS y plataformas web
              </p>
            </div>
          </div>

          <div className="mt-7 border-t border-[#193526] pt-5">
            <p className="font-mono text-[11px] uppercase leading-6 tracking-[0.12em] text-[#6C8579]">
              Sistemas Logísticos TMS <span className="text-[#75E4A2]">·</span>{" "}
              Plataformas SaaS <span className="text-[#75E4A2]">·</span>{" "}
              Webs de Alto Rendimiento
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
