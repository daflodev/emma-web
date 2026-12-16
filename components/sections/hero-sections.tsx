import { ArrowDown, ArrowUpRight } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="grid min-w-0 items-center gap-6 py-8 sm:gap-8 sm:py-12 md:grid-cols-[1.2fr_0.8fr] lg:py-16"
    >
      <div className="min-w-0">
        <p className="mb-4 inline-flex max-w-full min-w-0 break-words items-center gap-2 rounded-lg border border-[#75E4A2]/20 bg-[#75E4A2]/[0.06] px-2.5 py-1.5 font-mono text-[9px] uppercase leading-4 tracking-[0.1em] text-[#75E4A2] sm:mb-5 sm:text-[10px]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#75E4A2]"
          />
          <span className="min-w-0 break-words">
            Agencia de desarrollo web &amp; software a medida
          </span>
        </p>

        <h1
          id="hero-title"
          className="min-w-0 break-words text-[1.85rem] font-semibold leading-[1.12] tracking-[-0.04em] text-[#E9FBF0] sm:text-4xl lg:text-6xl"
        >
          Desarrollamos software a medida y plataformas web que escalan tu
          negocio.
        </h1>

        <p className="mt-3 min-w-0 break-words text-sm leading-5 text-[#94ACA0] sm:mt-4 sm:text-base sm:leading-6">
          En Emma Web creamos sitios de alto rendimiento, sistemas operativos y
          productos SaaS listos para producir.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:mt-6 sm:flex sm:flex-wrap sm:gap-3">
          <a
            href="#proyectos"
            className="inline-flex min-h-11 w-full min-w-0 items-center justify-center gap-2 rounded-full bg-[#75E4A2] px-4 py-2.5 text-sm font-semibold text-[#08110C] transition-colors duration-200 hover:bg-[#96F0B9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75E4A2] sm:w-auto"
          >
            Explorar casos de éxito
            <ArrowDown aria-hidden="true" size={15} />
          </a>
          <a
            href="#contacto"
            className="inline-flex min-h-11 w-full min-w-0 items-center justify-center gap-2 rounded-full border border-[#193526] px-4 py-2.5 text-sm font-medium text-[#E9FBF0] transition-colors duration-200 hover:border-[#96F0B9]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75E4A2] sm:w-auto"
          >
            Iniciar proyecto
            <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        </div>

        <div className="mt-5 flex min-w-0 flex-wrap gap-x-2 gap-y-1 border-t border-[#193526] pt-3 font-mono text-[9px] uppercase tracking-[0.1em] text-[#6C8579] sm:mt-6 sm:gap-x-3 sm:text-[10px]">
          <span className="min-w-0 break-words">Plataformas a medida</span>
          <span aria-hidden="true" className="text-[#75E4A2]">/</span>
          <span className="min-w-0 break-words">Sistemas operativos</span>
          <span aria-hidden="true" className="text-[#75E4A2]">/</span>
          <span className="min-w-0 break-words">Alto rendimiento</span>
        </div>
      </div>

      <div className="min-w-0">
        <div className="min-w-0 rounded-xl border border-[#193526] bg-[#0D1B14] p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-2">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[#75E4A2]"
            />
            <p className="min-w-0 break-words text-xs font-medium text-[#75E4A2]">
              Operación activa · Nuevos proyectos
            </p>
          </div>

          <div className="mt-4 grid min-w-0 grid-cols-3 divide-x divide-[#193526] border-y border-[#193526] py-3">
            <div className="min-w-0 px-2 first:pl-0">
              <p className="min-w-0 break-words text-sm font-semibold text-[#E9FBF0] sm:text-base">
                5+ años
              </p>
              <p className="mt-1 min-w-0 break-words text-[10px] leading-3 text-[#94ACA0] sm:text-xs sm:leading-4">
                Ingeniería web
              </p>
            </div>
            <div className="min-w-0 px-2">
              <p className="min-w-0 break-words text-xs font-semibold text-[#E9FBF0] sm:text-base">
                End-to-End
              </p>
              <p className="mt-1 min-w-0 break-words text-[10px] leading-3 text-[#94ACA0] sm:text-xs sm:leading-4">
                Diseño a despliegue
              </p>
            </div>
            <div className="min-w-0 px-2 pr-0">
              <p className="min-w-0 break-words text-xs font-semibold text-[#E9FBF0] sm:text-base">
                100% a medida
              </p>
              <p className="mt-1 min-w-0 break-words text-[10px] leading-3 text-[#94ACA0] sm:text-xs sm:leading-4">
                Código del cliente
              </p>
            </div>
          </div>

          <div className="mt-3 min-w-0">
            <p className="min-w-0 break-words font-mono text-[9px] uppercase leading-4 tracking-[0.1em] text-[#6C8579] sm:text-[10px]">
              TMS logístico <span className="text-[#75E4A2]">·</span> Plataformas
              SaaS <span className="text-[#75E4A2]">·</span> Web de alto rendimiento
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
