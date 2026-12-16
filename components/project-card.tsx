"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { ProjectCaseStudy } from "@/constants/projects"

interface ProjectCardProps {
  project: ProjectCaseStudy
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article className="flex min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-[#193526] bg-[#0D1B14] transition-colors duration-200 hover:border-[#96F0B9]/50">
      <div className="min-w-0">
        <div className="relative aspect-[16/7] min-w-0 overflow-hidden border-b border-[#193526] bg-[#08110C]">
          <Image
            src={project.image}
            alt={`Vista de ${project.title}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <span className="absolute left-3 top-3 min-w-0 max-w-[calc(100%-5rem)] break-words rounded-full border border-[#193526] bg-[#08110C]/90 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#75E4A2]">
            0{index + 1}
          </span>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver ${project.title} en vivo`}
              className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#193526] bg-[#08110C]/90 text-[#E9FBF0] transition-colors duration-200 hover:border-[#75E4A2] hover:text-[#75E4A2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75E4A2]"
            >
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          )}
        </div>

        <div className="min-w-0 p-4 sm:p-5">
          <h3 className="min-w-0 break-words text-base font-semibold tracking-tight text-[#E9FBF0] sm:text-lg">
            {project.title}
          </h3>
          <p className="mt-1 min-w-0 break-words text-xs leading-4 text-[#94ACA0] sm:text-sm">
            {project.description}
          </p>

          <div className="mt-3 rounded-lg border border-[#193526] bg-[#08110C]/70 px-3 py-2">
            <span className="block min-w-0 break-words font-mono text-[9px] uppercase tracking-[0.1em] text-[#75E4A2]">
              Impacto
            </span>
            <p className="mt-0.5 line-clamp-2 min-w-0 break-words text-xs leading-4 text-[#E9FBF0]/90">
              {project.impact}
            </p>
          </div>

          {expanded && (
            <dl className="mt-3 space-y-2 border-t border-[#193526] pt-3 text-xs leading-4">
              <div className="min-w-0">
                <dt className="min-w-0 break-words font-mono text-[9px] uppercase tracking-[0.1em] text-[#6C8579]">
                  Problema
                </dt>
                <dd className="mt-0.5 min-w-0 break-words text-[#94ACA0]">
                  {project.problem}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="min-w-0 break-words font-mono text-[9px] uppercase tracking-[0.1em] text-[#6C8579]">
                  Enfoque
                </dt>
                <dd className="mt-0.5 min-w-0 break-words text-[#94ACA0]">
                  {project.approach}
                </dd>
              </div>
            </dl>
          )}
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-3 border-t border-[#193526] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <ul aria-label="Tecnologías utilizadas" className="flex min-w-0 flex-wrap gap-1.5">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="max-w-full min-w-0 break-words rounded-md border border-[#193526] bg-[#08110C]/60 px-2 py-0.5 font-mono text-[9px] text-[#94ACA0]"
            >
              {technology}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex min-h-8 min-w-0 shrink-0 break-words items-center gap-1 self-start font-mono text-[10px] font-medium text-[#75E4A2] transition-colors duration-200 hover:text-[#96F0B9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75E4A2] sm:self-auto"
        >
          {expanded ? "Cerrar análisis" : "Ver análisis"}
          <span aria-hidden="true">{expanded ? "−" : "+"}</span>
        </button>
      </div>
    </article>
  )
}
