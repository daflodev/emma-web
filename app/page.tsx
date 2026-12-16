import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import { TechLogos } from "@/components/tech-logos"
import { ProjectsSection } from "@/components/sections/projects-section"
import { HeroSection } from "@/components/sections/hero-sections"
import { NavbarVertical } from "@/components/Navabar"
import { ContactSection } from "@/components/sections/contactSection"
import { Timeline } from "@/components/sections/TimeLine"

const sectionHeadingClass =
  "text-3xl font-semibold tracking-[-0.04em] text-[#E9FBF0] sm:text-4xl"

const SERVICES = [
  {
    number: "01",
    title: "Sitios Web & Landing Pages de Alta Conversión",
    description:
      "Diseño y desarrollo de presencia digital rápida, accesible y optimizada para SEO técnico, pensada para comunicar valor con claridad y convertir visitas en oportunidades comerciales.",
    deliverables: "Arquitectura web · Diseño responsivo · SEO técnico · Despliegue en producción",
  },
  {
    number: "02",
    title: "Plataformas Web, SaaS & Sistemas a Medida",
    description:
      "Desarrollo de sistemas operativos empresariales, plataformas logísticas, ERP y productos SaaS multi-tenant adaptados a la operación real de tu negocio.",
    deliverables: "Frontend & Backend · Bases de datos · Autenticación · Integración de APIs",
  },
  {
    number: "03",
    title: "Optimización, Rendimiento & Escalabilidad",
    description:
      "Auditorías de rendimiento y Core Web Vitals, refactorización de interfaces y migraciones a Next.js para reducir tiempos de carga y preparar tu producto para escalar.",
    deliverables: "Core Web Vitals · Migración a Next.js · Arquitectura modular · Mantenimiento evolutivo",
  },
]

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Diagnóstico y alcance",
    description:
      "Analizamos el problema de negocio, los usuarios y los requerimientos clave para definir un alcance claro, tiempos realistas y entregables concretos.",
  },
  {
    step: "02",
    title: "Arquitectura y diseño",
    description:
      "Estructuramos los flujos de usuario, el modelo de datos y la interfaz cuidando la claridad visual y la experiencia en cualquier dispositivo.",
  },
  {
    step: "03",
    title: "Desarrollo ágil",
    description:
      "Construcción con entregas parciales verificables en entornos de prueba para que tengas visibilidad continua del avance sin sorpresas al final.",
  },
  {
    step: "04",
    title: "Lanzamiento y soporte",
    description:
      "Despliegue en producción, validación de rendimiento, documentación básica y acompañamiento técnico posterior a la entrega.",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#08110C] text-[#E9FBF0] selection:bg-[#75E4A2]/30 selection:text-[#08110C]">
      <NavbarVertical />

      <main id="contenido" className="mx-auto max-w-7xl px-5 sm:px-8">
        <HeroSection />

        {/* SERVICIOS */}
        <section
          id="servicios"
          aria-labelledby="services-title"
          className="scroll-mt-24 border-t border-[#193526] py-20 sm:py-28"
        >
          <div className="mb-12 grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:items-end md:gap-20">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-[#75E4A2]">
                Servicios
              </p>
              <h2 id="services-title" className={sectionHeadingClass}>
                Soluciones web enfocadas en operación y negocio.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-[#94ACA0]">
              Nuestros servicios eliminan cuellos de botella operativos con
              herramientas digitales que optimizan procesos, mejoran la eficiencia y
              permiten escalar el negocio con confianza.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.number}
                className="flex flex-col justify-between rounded-2xl border border-[#193526] bg-[#0D1B14] p-6 transition-colors hover:border-[#96F0B9]/40"
              >
                <div>
                  <span className="font-mono text-xs text-[#75E4A2]">
                    {service.number}
                  </span>
                  <h3 className="mt-3 text-xl font-medium tracking-tight text-[#E9FBF0]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#94ACA0]">
                    {service.description}
                  </p>
                </div>
                <p className="mt-6 border-t border-[#193526] pt-4 font-mono text-xs text-[#6C8579]">
                  {service.deliverables}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* CASOS DE ESTUDIO */}
        <section
          id="proyectos"
          aria-labelledby="projects-title"
          className="scroll-mt-24 border-t border-[#193526] py-20 sm:py-28"
        >
          <div className="mb-12 grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:items-end md:gap-20">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-[#75E4A2]">
                Trabajo seleccionado
              </p>
              <h2 id="projects-title" className={sectionHeadingClass}>
                Casos de estudio
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-[#94ACA0]">
              Cada proyecto parte de una necesidad operativa real. Aquí presento el
              problema abordado, la arquitectura aplicada y el impacto funcional,
              distinguiendo los resultados descritos de métricas que no han sido
              publicadas.
            </p>
          </div>
          <ProjectsSection />
        </section>

        {/* PROCESO DE TRABAJO */}
        <section
          id="proceso"
          aria-labelledby="process-title"
          className="scroll-mt-24 border-t border-[#193526] py-20 sm:py-28"
        >
          <div className="mb-12 grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:items-end md:gap-20">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-[#75E4A2]">
                Metodología
              </p>
              <h2 id="process-title" className={sectionHeadingClass}>
                Cómo trabajamos cada proyecto.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-[#94ACA0]">
              Un proceso directo y transparente diseñado para avanzar con claridad
              desde la definición inicial hasta el despliegue en producción.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="border-t border-[#193526] pt-5"
              >
                <span className="font-mono text-xs text-[#75E4A2]">
                  Paso {item.step}
                </span>
                <h3 className="mt-2 text-lg font-medium text-[#E9FBF0]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#94ACA0]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* LA AGENCIA Y SU FUNDADOR */}
        <section
          id="sobre-mi"
          aria-labelledby="about-title"
          className="scroll-mt-24 border-t border-[#193526] py-20 sm:py-28"
        >
          <div className="grid items-start gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
            {/* Columna izquierda: Título + Foto del fundador */}
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-[#75E4A2]">
                La Agencia · Fundador
              </p>
              <h2 id="about-title" className={sectionHeadingClass}>
                Ingeniería senior con trato directo.
              </h2>

              <figure className="mt-8 max-w-xs overflow-hidden rounded-2xl border border-[#193526] bg-[#0D1B14] p-2 shadow-[0_0_40px_rgba(117,228,162,0.08)]">
                <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#08110C]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(117,228,162,0.18),rgba(13,27,20,0.6)_60%,#08110C_100%)]"
                  />

                 <Image
                    src="/assets/perfil-daniel.png"
                    alt="Daniel Flórez, fundador y desarrollador principal de Emma Web"
                    fill
                    sizes="(max-width: 768px) 320px, 340px"
                    className="relative z-10  translate-y-28 scale-[2.25] object-cover object-top transition-transform duration-500 group-hover:scale-[2.28]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-28 bg-gradient-to-t from-[#08110C] via-[#08110C]/75 to-transparent"
                  />

                  <figcaption className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between rounded-lg border border-[#193526] bg-[#08110C]/90 px-3 py-2 backdrop-blur-md">
                    <div>
                      <p className="text-xs font-medium text-[#E9FBF0]">Daniel Flórez</p>
                      <p className="font-mono text-[11px] text-[#75E4A2]">
                        Fundador · 5 años exp.
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#75E4A2] shadow-[0_0_8px_#75E4A2]"
                    />
                  </figcaption>
                </div>
              </figure>
            </div>

            {/* Columna derecha: Narrativa de la agencia */}
            <div className="space-y-5 text-base leading-7 text-[#94ACA0] md:pt-8">
              <p>
                <strong className="font-medium text-[#E9FBF0]">Emma Web</strong> es una
                agencia de desarrollo web y productos digitales fundada y dirigida por{" "}
                <strong className="font-medium text-[#E9FBF0]">Daniel Flórez</strong>.
                Con cinco años de experiencia evolucionando desde el desarrollo frontend
                hacia arquitecturas Full-Stack, acompañamos a empresas y emprendedores a
                construir plataformas sólidas con dirección técnica directa de principio
                a fin.
              </p>
              <p>
                Antes de escribir una línea de código, analizamos el problema real del
                negocio: quién utiliza el sistema, qué operación debe simplificar y cómo
                garantizar que la plataforma sea escalable, mantenible y confiable en
                producción.
              </p>
              <p className="text-sm text-[#6C8579]">
                Nuestra ejecución está respaldada por experiencia profesional en
                LSV-Tech, plataformas desplegadas en producción y formación como
                Tecnólogo en Análisis y Desarrollo de Sistemas de Información.
              </p>
              <a
                href="#trayectoria"
                className="inline-flex items-center gap-2 pt-1 text-sm font-medium text-[#75E4A2] transition-colors hover:text-[#96F0B9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75E4A2]"
              >
                Ver trayectoria completa
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            </div>
          </div>

          <div className="mt-16 border-t border-[#193526] pt-8">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="text-lg font-medium text-[#E9FBF0]">Stack principal</h3>
              <p className="text-sm text-[#6C8579]">
                Herramientas con las que construimos productos rápidos y escalables.
              </p>
            </div>
            <TechLogos />
          </div>
        </section>

        {/* TRAYECTORIA */}
        <section
          id="trayectoria"
          aria-labelledby="career-title"
          className="scroll-mt-24 border-t border-[#193526] py-20 sm:py-28"
        >
          <div className="mb-12 grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:items-end md:gap-20">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-[#75E4A2]">
                Respaldo técnico
              </p>
              <h2 id="career-title" className={sectionHeadingClass}>
                Trayectoria profesional
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-[#94ACA0]">
              Cinco años de recorrido desde el desarrollo de interfaces hasta la
              arquitectura Full-Stack y el liderazgo técnico de productos web.
            </p>
          </div>
          <Timeline />
        </section>

        {/* CONTACTO */}
        <section
          id="contacto"
          aria-labelledby="contact-title"
          className="scroll-mt-24 border-t border-[#193526] py-20 sm:py-28"
        >
          <ContactSection />
        </section>

        <footer className="flex flex-col gap-3 border-t border-[#193526] py-7 text-xs text-[#6C8579] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()}</span>
            <Image
              src="/assets/logo-vertical.jpeg"
              alt="Emma Web — Agencia de Desarrollo Web"
              width={88}
              height={110}
              className="h-14 w-auto object-contain mix-blend-lighten"
            />
            <span>Liderada por Daniel Flórez · Agencia de Desarrollo Web</span>
          </div>
        </footer>
      </main>
    </div>
  )
}