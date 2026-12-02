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
      className="group overflow-hidden rounded-2xl border border-white/10 bg-[#171a16] transition-colors duration-300 hover:border-lime-300/30"
    >
      <div className="relative aspect-[16/8] overflow-hidden border-b border-white/10 bg-[#20241d]">
        <Image
          src={project.image}
          alt={`Vista de ${project.title}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#101210]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-lime-200 backdrop-blur">
          Caso de estudio · 0{index + 1}
        </span>
      </div>

      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-zinc-400">{project.description}</p>
          </div>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver ${project.title} en una nueva pestaña`}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-all hover:border-lime-300/50 hover:text-lime-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300"
            >
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          )}
        </div>

        <dl className="mt-7 space-y-5">
          <div className="grid gap-1.5 border-t border-white/[0.07] pt-4 sm:grid-cols-[100px_1fr] sm:gap-4">
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">Problema</dt>
            <dd className="text-sm leading-6 text-zinc-300">{project.problem}</dd>
          </div>
          <div className="grid gap-1.5 border-t border-white/[0.07] pt-4 sm:grid-cols-[100px_1fr] sm:gap-4">
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">Enfoque</dt>
            <dd className="text-sm leading-6 text-zinc-300">{project.approach}</dd>
          </div>
          <div className="grid gap-1.5 border-t border-white/[0.07] pt-4 sm:grid-cols-[100px_1fr] sm:gap-4">
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime-200/80">Impacto</dt>
            <dd className="text-sm leading-6 text-zinc-300">{project.impact}</dd>
          </div>
        </dl>

        <ul aria-label="Tecnologías utilizadas" className="mt-7 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] text-zinc-400"
            >
              {technology}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  )
}
