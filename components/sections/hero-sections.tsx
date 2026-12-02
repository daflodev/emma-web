import Image from "next/image"
import { ArrowDown, ArrowUpRight, Download } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="grid min-h-[calc(100svh-73px)] items-center gap-12 py-16 md:grid-cols-[1.25fr_0.75fr] md:py-24"
    >
      <div>
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/[0.06] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-lime-200">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-lime-300" />
          Desarrollador Full-Stack · 5 años de experiencia
        </p>

        <h1
          id="hero-title"
          className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl"
        >
          Construyo productos web que hacen{" "}
          <span className="text-lime-200">más simple</span> el trabajo real.
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
          Soy Daniel Flórez, desarrollador Full-Stack. Diseño y construyo
          experiencias web de punta a punta, desde interfaces claras hasta
          plataformas y herramientas para operaciones de negocio.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#proyectos"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-lime-300 px-5 py-3 text-sm font-semibold text-[#121510] transition-transform hover:-translate-y-0.5 hover:bg-lime-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-200"
          >
            Explorar casos de estudio
            <ArrowDown aria-hidden="true" size={16} />
          </a>
          <a
            href="#contacto"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-300"
          >
            Hablemos
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
          <a
            href="/assets/CV-DANIEL-DUVAN-FLOREZ-PAYARES.pdf"
            download
            className="inline-flex min-h-12 items-center gap-2 px-3 py-3 text-sm font-medium text-zinc-400 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-300 sm:hidden"
          >
            Descargar CV
            <Download aria-hidden="true" size={15} />
          </a>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-5 font-mono text-xs uppercase tracking-wider text-zinc-500">
          <span>Producto web</span>
          <span aria-hidden="true" className="text-lime-300">/</span>
          <span>Frontend &amp; backend</span>
          <span aria-hidden="true" className="text-lime-300">/</span>
          <span>Experiencia de usuario</span>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-sm md:max-w-none">
        <div aria-hidden="true" className="absolute -inset-4 rounded-[2rem] border border-lime-300/10" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#20241d]">
          <Image
            src="/assets/perfil.jpeg"
            alt="Daniel Flórez"
            fill
            priority
            sizes="(max-width: 768px) 80vw, 36vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101210] via-[#101210]/35 to-transparent p-6 pt-20">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime-200">
              Diseñar · construir · mejorar
            </p>
            <p className="mt-2 text-sm text-white/80">
              Soluciones útiles, con atención al detalle.
            </p>
          </div>
        </div>
        <div className="absolute -bottom-5 -left-3 rounded-xl border border-white/10 bg-[#191c17] px-4 py-3 shadow-xl sm:-left-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-500">Enfoque</p>
          <p className="mt-1 text-sm font-medium text-white">Full-Stack · Producto</p>
        </div>
      </div>
    </section>
  )
}
