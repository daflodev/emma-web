"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import type { ProjectCaseStudy } from "@/constants/projects"

interface ProjectCardProps {
  project: ProjectCaseStudy
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        delay: shouldReduceMotion ? 0 : index * 0.08,
        duration: shouldReduceMotion ? 0 : 0.45,
        ease: "easeOut",
      }}
      viewport={{ once: true, margin: "-40px" }}
      className="group overflow-hidden rounded-2xl border border-[#193526] bg-[#0D1B14] transition-colors duration-300 hover:border-[#96F0B9]/30"
    >
      <div className="relative aspect-[16/8] overflow-hidden border-b border-[#193526] bg-[#0D1B14]">
        <Image
          src={project.image}
          alt={`Vista de ${project.title}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
        <span className="absolute left-4 top-4 rounded-full border border-[#193526] bg-[#08110C]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#75E4A2] backdrop-blur">
          Caso de estudio · 0{index + 1}
        </span>
      </div>

      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-[#E9FBF0] sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#94ACA0]">{project.description}</p>
          </div>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver ${project.title} en una nueva pestaña`}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#193526] text-[#94ACA0] transition-all hover:border-[#96F0B9]/50 hover:text-[#96F0B9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75E4A2]"
            >
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          )}
        </div>

        <dl className="mt-7 space-y-5">
          <div className="grid gap-1.5 border-t border-[#193526] pt-4 sm:grid-cols-[100px_1fr] sm:gap-4">
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6C8579]">Problema</dt>
            <dd className="text-sm leading-6 text-[#94ACA0]">{project.problem}</dd>
          </div>
          <div className="grid gap-1.5 border-t border-[#193526] pt-4 sm:grid-cols-[100px_1fr] sm:gap-4">
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6C8579]">Enfoque</dt>
            <dd className="text-sm leading-6 text-[#94ACA0]">{project.approach}</dd>
          </div>
          <div className="grid gap-1.5 border-t border-[#193526] pt-4 sm:grid-cols-[100px_1fr] sm:gap-4">
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#75E4A2]/80">Impacto</dt>
            <dd className="text-sm leading-6 text-[#94ACA0]">{project.impact}</dd>
          </div>
        </dl>

        <ul aria-label="Tecnologías utilizadas" className="mt-7 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-[#193526] px-2.5 py-1 font-mono text-[10px] text-[#94ACA0]"
            >
              {technology}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  )
}
