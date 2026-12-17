import Image from "next/image"
import { TechLogos } from "@/components/tech-logos"
import { ProjectsSection } from "@/components/sections/projects-section"
import { HeroSection } from "@/components/sections/hero-sections"
import { NavbarVertical } from "@/components/Navabar"
import { ContactSection } from "@/components/sections/contactSection"
import { FAQSection } from "@/components/sections/faq-section"
import { Reveal } from "@/components/motion/reveal"
import { Briefcase, Code2, MapPin, MessageCircle } from "lucide-react"

const sectionHeadingClass =
  "min-w-0 break-words text-2xl font-semibold tracking-[-0.04em] text-[#F1F5F9] sm:text-3xl"
const monoLabelClass =
  "min-w-0 break-words font-mono text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]"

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
    <div className="min-h-screen w-full bg-[#070B12] text-[#F1F5F9] selection:bg-[#38BDF8]/25 selection:text-[#F1F5F9]">
      <NavbarVertical />

      <main
        id="contenido"
        className="w-full min-w-0 overflow-x-clip"
      >
        <HeroSection />

        <div className="mx-auto w-full max-w-[1400px] min-w-0 px-4 sm:px-6 lg:px-10">
          <section
            id="servicios"
            aria-labelledby="services-title"
            className="scroll-mt-20 border-t border-[#1E293B] py-11 sm:py-16 lg:py-20"
          >
            <Reveal delay={0.05}>
              <div className="mb-6 grid min-w-0 gap-3 sm:mb-8 sm:gap-6 md:grid-cols-[0.85fr_1.15fr] md:items-end">
                <div className="min-w-0">
                  <p className={monoLabelClass}>Servicios</p>
                  <h2 id="services-title" className={`${sectionHeadingClass} mt-2`}>
                    Soluciones digitales para crecer y operar mejor.
                  </h2>
                </div>
                <p className="min-w-0 max-w-xl break-words text-sm leading-5 text-[#94A3B8]">
                  Aplicamos tecnología a retos operativos y oportunidades de crecimiento.
                </p>
              </div>
            </Reveal>

            <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
              {SERVICES.map((service, index) => (
                <Reveal key={service.number} delay={index * 0.06} className="min-w-0">
                  <article className="h-full min-w-0 rounded-xl border border-[#1E293B] bg-[#0D131F] p-4 transition-colors duration-300 ease-out hover:border-[#7DD3FC]/50 sm:p-5">
                    <span className={monoLabelClass}>{service.number}</span>
                    <h3 className="mt-2 min-w-0 break-words text-base font-medium text-[#F1F5F9] sm:text-lg">
                      {service.title}
                    </h3>
                    <p className="mt-2 min-w-0 break-words text-sm leading-5 text-[#94A3B8]">
                      {service.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="differentiators-title"
            className="border-t border-[#1E293B] py-11 sm:py-16 lg:py-20"
          >
            <Reveal delay={0.05}>
              <div className="mb-6 min-w-0 sm:mb-8">
                <p className={monoLabelClass}>Diferenciales</p>
                <h2 id="differentiators-title" className={`${sectionHeadingClass} mt-2`}>
                  Ventajas claras, resultados medibles.
                </h2>
              </div>
            </Reveal>
            <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {DIFFERENTIATORS.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.06} className="min-w-0">
                  <article className="h-full min-w-0 rounded-xl border border-[#1E293B] bg-[#0D131F] p-4 sm:p-5">
                    <span className={monoLabelClass}>0{index + 1}</span>
                    <h3 className="mt-2 min-w-0 break-words text-base font-medium text-[#F1F5F9]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 min-w-0 break-words text-sm leading-5 text-[#94A3B8]">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          <section
            id="proyectos"
            aria-labelledby="projects-title"
            className="scroll-mt-20 border-t border-[#1E293B] py-11 sm:py-16 lg:py-20"
          >
            <Reveal delay={0.05}>
              <div className="mb-6 min-w-0 sm:mb-8">
                <p className={monoLabelClass}>Casos de éxito</p>
                <h2 id="projects-title" className={`${sectionHeadingClass} mt-2`}>
                  Proyectos con impacto operativo.
                </h2>
              </div>
            </Reveal>
            <ProjectsSection />
          </section>

          <section
            id="proceso"
            aria-labelledby="process-title"
            className="scroll-mt-20 border-t border-[#1E293B] py-11 sm:py-16 lg:py-20"
          >
            <Reveal delay={0.05}>
              <div className="mb-6 min-w-0 sm:mb-8">
                <p className={monoLabelClass}>Metodología</p>
                <h2 id="process-title" className={`${sectionHeadingClass} mt-2`}>
                  De la idea al lanzamiento.
                </h2>
              </div>
            </Reveal>

            <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {PROCESS_STEPS.map((item, index) => (
                <Reveal key={item.step} delay={index * 0.06} className="min-w-0">
                  <article className="h-full min-w-0 border-t border-[#1E293B] pt-3.5 sm:pt-4">
                    <span className={monoLabelClass}>Paso {item.step}</span>
                    <h3 className="mt-1.5 min-w-0 break-words text-sm font-medium text-[#F1F5F9] sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1 min-w-0 break-words text-xs leading-4 text-[#94A3B8] sm:text-sm sm:leading-5">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          <section
            id="nosotros"
            aria-labelledby="founder-heading"
            className="scroll-mt-20 border-t border-[#1E293B] py-11 sm:py-16"
          >
            <Reveal>
              <div className="rounded-2xl border border-[#1E293B] bg-[#0D131F] p-5 sm:p-8 lg:p-10">
                <div className="grid min-w-0 grid-cols-1 items-center gap-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-8 lg:gap-10">
                  {/* Retrato con tu encuadre actual, estático (sin zoom al hacer hover) */}
                  <div className="relative mx-auto aspect-square w-48 shrink-0 overflow-hidden rounded-2xl border border-[#1E293B] bg-[#111A2B] sm:mx-0 sm:w-56">
                    <Image
                      src="/assets/perfil-daniel.png"
                      alt="Daniel Flórez, fundador y director técnico de Emma Web"
                      fill
                      sizes="(max-width: 640px) 480px, 560px"
                      className="z-10 translate-y-20 scale-[2.45] object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-[#111A2B] to-transparent"
                    />
                  </div>

                  <div className="min-w-0 text-center sm:text-left">
                    <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
                      <span
                        aria-hidden="true"
                        className="hidden h-px w-5 bg-[#38BDF8]/70 sm:inline-block"
                      />
                      Sobre el fundador
                    </p>

                    <h2
                      id="founder-heading"
                      className="mt-2 text-2xl font-semibold tracking-tight text-[#F1F5F9] sm:text-3xl"
                    >
                      Daniel Flórez
                    </h2>

                    <p className="mt-1 text-sm font-medium text-[#F1F5F9]/80">
                      Fundador &amp; Director Técnico · Emma Web
                    </p>

                    <div className="mx-auto mt-3.5 max-w-2xl space-y-2.5 text-sm leading-6 text-[#94A3B8] sm:mx-0 sm:text-[15px] sm:leading-7">
                      <p>
                        Llevo más de 5 años construyendo plataformas web y software en
                        producción, con trayectoria en entornos empresariales como{" "}
                        <strong className="font-medium text-[#F1F5F9]">LSV-Tech</strong>.
                      </p>
                      <p>
                        Fundé{" "}
                        <strong className="font-medium text-[#F1F5F9]">Emma Web</strong>{" "}
                        para entregar soluciones que realmente sostienen una operación:
                        desde sitios rápidos orientados a ventas hasta sistemas a medida
                        como plataformas logísticas y SaaS multi-tenant. Sin
                        intermediarios ni plantillas recicladas — hablas directamente con
                        quien diseña la arquitectura y escribe el código.
                      </p>
                    </div>

                    <ul className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                      <li className="inline-flex items-center gap-1.5 rounded-full border border-[#1E293B] bg-[#070B12]/80 px-3 py-1 font-mono text-[11px] text-[#F1F5F9]/90">
                        <Code2 aria-hidden="true" size={13} className="shrink-0 text-[#38BDF8]" />
                        5+ años · Full-Stack
                      </li>
                      <li className="inline-flex items-center gap-1.5 rounded-full border border-[#1E293B] bg-[#070B12]/80 px-3 py-1 font-mono text-[11px] text-[#F1F5F9]/90">
                        <Briefcase aria-hidden="true" size={13} className="shrink-0 text-[#38BDF8]" />
                        Exp. en LSV-Tech
                      </li>
                      <li className="inline-flex items-center gap-1.5 rounded-full border border-[#1E293B] bg-[#070B12]/80 px-3 py-1 font-mono text-[11px] text-[#F1F5F9]/90">
                        <MapPin aria-hidden="true" size={13} className="shrink-0 text-[#38BDF8]" />
                        Cartagena, Colombia
                      </li>
                    </ul>

                    <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-start">
                      <a
                        href="https://wa.me/57TUNUMERO?text=Hola%20Daniel%2C%20quiero%20hablar%20sobre%20un%20proyecto%20con%20Emma%20Web."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#38BDF8] px-5 text-sm font-semibold text-[#070B12] transition-colors duration-200 hover:bg-[#7DD3FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:w-auto"
                      >
                        <MessageCircle aria-hidden="true" size={16} />
                        Hablar por WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          {/* <section
            id="faq"
            aria-labelledby="faq-title"
            className="scroll-mt-20 grid min-w-0 gap-5 border-t border-[#1E293B] py-11 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20"
          >
            <Reveal delay={0.05} className="min-w-0 lg:col-span-4">
              <div className="mb-5 min-w-0 sm:mb-6">
                <p className={monoLabelClass}>FAQ</p>
                <h2 id="faq-title" className={`${sectionHeadingClass} mt-2`}>
                  Respuestas rápidas.
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="min-w-0 lg:col-span-8">
              <FAQSection />
            </Reveal>
          </section> */}

          <section
            id="contacto"
            aria-labelledby="contact-title"
            className="scroll-mt-20 border-t border-[#1E293B] py-11 sm:py-16 lg:py-20"
          >
            <ContactSection />
          </section>

        </div>
        <footer className="mx-auto flex w-full max-w-[1400px] min-w-0 flex-col gap-4 border-t border-[#1E293B] px-4 py-6 text-xs text-[#64748B] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
          <div className="flex min-w-0 flex-col items-start gap-2">
            <Image
              src="/assets/logo-vertical.jpeg"
              alt="Emma Web — Agencia de Desarrollo Web"
              width={128}
              height={160}
              className="h-16 w-auto object-contain mix-blend-lighten hue-rotate-[52deg]"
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
                className="transition-colors duration-300 ease-out hover:text-[#38BDF8]"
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
