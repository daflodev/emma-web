import Image from "next/image"
import { TechLogos } from "@/components/tech-logos"
import { ProjectsSection } from "@/components/sections/projects-section"
import { HeroSection } from "@/components/sections/hero-sections"
import { NavbarVertical } from "@/components/Navabar"
import { ContactSection } from "@/components/sections/contactSection"
import { FAQSection } from "@/components/sections/faq-section"

const sectionHeadingClass =
  "min-w-0 break-words text-2xl font-semibold tracking-[-0.04em] text-[#E9FBF0] sm:text-3xl"
const monoLabelClass =
  "min-w-0 break-words font-mono text-[10px] uppercase tracking-[0.14em] text-[#75E4A2]"

const SERVICES = [
  {
    number: "01",
    title: "Sitios web y landing pages",
    description: "Atraemos clientes con sitios rápidos, accesibles y preparados para SEO.",
  },
  {
    number: "02",
    title: "Software y plataformas a medida",
    description: "Desarrollamos SaaS, ERP, TMS e integraciones para optimizar operaciones.",
  },
  {
    number: "03",
    title: "Rendimiento y escalabilidad",
    description: "Mejoramos Core Web Vitals y modernizamos sistemas para sostener el crecimiento.",
  },
]

const DIFFERENTIATORS = [
  {
    title: "Código del cliente",
    description: "Entregamos código documentado y propiedad de tu empresa.",
  },
  {
    title: "Dirección técnica senior",
    description: "Daniel Flórez lidera cada proyecto desde ingeniería.",
  },
  {
    title: "Avances semanales",
    description: "Validamos entregas reales en entornos de prueba.",
  },
  {
    title: "Arquitectura escalable",
    description: "Construimos con tecnologías modernas y mantenibles.",
  },
]

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Diagnóstico",
    description: "Acordamos objetivos, alcance y prioridades.",
  },
  {
    step: "02",
    title: "Arquitectura y diseño",
    description: "Definimos estructura, flujos y experiencia.",
  },
  {
    step: "03",
    title: "Desarrollo ágil",
    description: "Implementamos y validamos por entregas.",
  },
  {
    step: "04",
    title: "Lanzamiento y soporte",
    description: "Desplegamos y acompañamos la evolución.",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen w-full bg-[#08110C] text-[#E9FBF0] selection:bg-[#75E4A2]/30 selection:text-[#08110C]">
      <NavbarVertical />

      <main
        id="contenido"
        className="mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6"
      >
        <HeroSection />

        <section
          id="servicios"
          aria-labelledby="services-title"
          className="scroll-mt-20 border-t border-[#193526] py-11 sm:py-16 lg:py-20"
        >
          <div className="mb-6 grid min-w-0 gap-3 sm:mb-8 sm:gap-6 md:grid-cols-[0.85fr_1.15fr] md:items-end">
            <div className="min-w-0">
              <p className={monoLabelClass}>Servicios</p>
              <h2 id="services-title" className={`${sectionHeadingClass} mt-2`}>
                Soluciones digitales para crecer y operar mejor.
              </h2>
            </div>
            <p className="min-w-0 break-words text-sm leading-5 text-[#94ACA0]">
              Aplicamos tecnología a retos operativos y oportunidades de crecimiento.
            </p>
          </div>

          <div className="grid min-w-0 gap-3.5 md:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.number}
                className="min-w-0 rounded-xl border border-[#193526] bg-[#0D1B14] p-4 transition-colors duration-200 hover:border-[#96F0B9]/50 sm:p-5"
              >
                <span className={monoLabelClass}>{service.number}</span>
                <h3 className="mt-2 min-w-0 break-words text-base font-medium text-[#E9FBF0] sm:text-lg">
                  {service.title}
                </h3>
                <p className="mt-2 min-w-0 break-words text-sm leading-5 text-[#94ACA0]">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="differentiators-title"
          className="border-t border-[#193526] py-11 sm:py-16 lg:py-20"
        >
          <div className="mb-6 min-w-0 sm:mb-8">
            <p className={monoLabelClass}>Diferenciales</p>
            <h2 id="differentiators-title" className={`${sectionHeadingClass} mt-2`}>
              Ventajas claras, resultados medibles.
            </h2>
          </div>
          <div className="grid min-w-0 grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {DIFFERENTIATORS.map((item, index) => (
              <article
                key={item.title}
                className="min-w-0 rounded-xl border border-[#193526] bg-[#0D1B14] p-4 sm:p-5"
              >
                <span className={monoLabelClass}>0{index + 1}</span>
                <h3 className="mt-2 min-w-0 break-words text-base font-medium text-[#E9FBF0]">
                  {item.title}
                </h3>
                <p className="mt-1.5 min-w-0 break-words text-sm leading-5 text-[#94ACA0]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="proyectos"
          aria-labelledby="projects-title"
          className="scroll-mt-20 border-t border-[#193526] py-11 sm:py-16 lg:py-20"
        >
          <div className="mb-6 min-w-0 sm:mb-8">
            <p className={monoLabelClass}>Casos de éxito</p>
            <h2 id="projects-title" className={`${sectionHeadingClass} mt-2`}>
              Proyectos con impacto operativo.
            </h2>
          </div>
          <ProjectsSection />
        </section>

        <section
          id="proceso"
          aria-labelledby="process-title"
          className="scroll-mt-20 border-t border-[#193526] py-11 sm:py-16 lg:py-20"
        >
          <div className="mb-6 min-w-0 sm:mb-8">
            <p className={monoLabelClass}>Metodología</p>
            <h2 id="process-title" className={`${sectionHeadingClass} mt-2`}>
              De la idea al lanzamiento.
            </h2>
          </div>

          <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <article
                key={item.step}
                className="min-w-0 border-t border-[#193526] pt-3.5 sm:pt-4"
              >
                <span className={monoLabelClass}>Paso {item.step}</span>
                <h3 className="mt-1.5 min-w-0 break-words text-sm font-medium text-[#E9FBF0] sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1 min-w-0 break-words text-xs leading-4 text-[#94ACA0] sm:text-sm sm:leading-5">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="nosotros"
          className="border-t border-[#193526] py-11 sm:py-16"
        >
          <div className="rounded-2xl border border-[#193526] bg-[#0D1B14] p-5 sm:p-8">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-8">
              <div className="relative aspect-square w-48 shrink-0 overflow-hidden rounded-2xl border border-[#193526] bg-[#14261D] sm:w-56">
                <Image
                  src="/assets/daniel-florez.png"
                  alt="Daniel Flórez, fundador y director técnico de Emma Web"
                  fill
                  priority
                  sizes="(max-width: 640px) 384px, 560px"
                  className="z-10 origin-top -translate-y-[38%] scale-[2.15] object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-[#14261D] to-transparent"
                />
              </div>

              <div className="min-w-0 flex-1 text-center sm:text-left">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#75E4A2]">
                  Nosotros
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#E9FBF0] sm:text-3xl">
                  Daniel Flórez
                </h2>
                <p className="mt-1 text-sm font-medium text-[#E9FBF0]/80">
                  Fundador &amp; Director Técnico · Emma Web
                </p>
                <p className="mt-3 max-w-xl text-sm leading-6 text-[#94ACA0]">
                  cinco años de ingeniería web
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="faq"
          aria-labelledby="faq-title"
          className="scroll-mt-20 border-t border-[#193526] py-11 sm:py-16 lg:py-20"
        >
          <div className="mb-5 min-w-0 sm:mb-6">
            <p className={monoLabelClass}>FAQ</p>
            <h2 id="faq-title" className={`${sectionHeadingClass} mt-2`}>
              Respuestas rápidas.
            </h2>
          </div>
          <FAQSection />
        </section>

        <section
          id="contacto"
          aria-labelledby="contact-title"
          className="scroll-mt-20 border-t border-[#193526] py-11 sm:py-16 lg:py-20"
        >
          <ContactSection />
        </section>

        <footer className="flex min-w-0 flex-col gap-4 border-t border-[#193526] py-6 text-xs text-[#6C8579] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-col items-start gap-2">
            <Image
              src="/assets/logo-vertical.jpeg"
              alt="Emma Web — Agencia de Desarrollo Web"
              width={128}
              height={160}
              className="h-16 w-auto object-contain mix-blend-lighten"
            />
            <p className="min-w-0 break-words">
              © {new Date().getFullYear()} Emma Web. Todos los derechos reservados.
            </p>
            <p>Agencia de Desarrollo Web &amp; Software a Medida</p>
          </div>
          <nav
            aria-label="Enlaces rápidos"
            className="flex min-w-0 flex-wrap gap-x-4 gap-y-2"
          >
            {[
              { label: "Servicios", href: "#servicios" },
              { label: "Casos", href: "#proyectos" },
              { label: "Proceso", href: "#proceso" },
              { label: "Nosotros", href: "#nosotros" },
              { label: "FAQ", href: "#faq" },
              { label: "Contacto", href: "#contacto" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors duration-200 hover:text-[#75E4A2]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </footer>
      </main>
    </div>
  )
}
