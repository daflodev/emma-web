"use client"

import { motion, useReducedMotion } from "framer-motion"

const timelineData = [
  {
    year: "2025 - Actualidad",
    title: "Desarrollador Independiente · Freelancer",
    description:
      "Desarrollo soluciones web y plataformas SaaS multi-tenant, desde la definición de flujos hasta la implementación de interfaces y funcionalidades.",
  },
  {
    year: "2023 - 2025",
    title: "Desarrollador Full-Stack · LSV-Tech",
    description:
      "Desarrollo frontend y backend de soluciones tecnológicas y optimización de flujos de trabajo orientados a la experiencia de usuario.",
  },
  {
    year: "2022 - 2023",
    title: "Desarrollador Frontend · LSV-Tech",
    description:
      "Implementación de interfaces de usuario, mejora de experiencia y creación de componentes reutilizables para aplicaciones web.",
  },
  {
    year: "2021",
    title: "Desarrollador en Formación · LSV-Tech",
    description:
      "Participación en proyectos de desarrollo web y colaboración en equipos ágiles para entregar soluciones digitales.",
  },
  {
    year: "2016 - 2018",
    title: "Tecnólogo ADSI · SENA",
    description:
      "Formación en Análisis y Desarrollo de Sistemas de Información, con fundamentos de lógica de programación y ciclo de vida de software.",
  },
]

export function Timeline() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <ol className="space-y-0">
      {timelineData.map((item, index) => (
        <motion.li
          key={`${item.year}-${item.title}`}
          initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{
            delay: shouldReduceMotion ? 0 : index * 0.06,
            duration: shouldReduceMotion ? 0 : 0.4,
          }}
          className="relative grid gap-2 border-l border-[#193526] pb-9 pl-7 last:pb-0 sm:grid-cols-[170px_1fr] sm:gap-8"
        >
          <span
            aria-hidden="true"
            className="absolute -left-[4px] top-1.5 h-2 w-2 rounded-full bg-[#75E4A2] ring-4 ring-[#08110C]"
          />
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#75E4A2]/80">
            {item.year}
          </p>
          <div>
            <h3 className="font-medium text-[#E9FBF0]">{item.title}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#94ACA0]">
              {item.description}
            </p>
          </div>
        </motion.li>
      ))}
    </ol>
  )
}
