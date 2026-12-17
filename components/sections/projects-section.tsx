"use client"

import Image from "next/image"
import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowRight, ArrowUpRight, Check, LockKeyhole } from "lucide-react"
import { ALL_PROJECTS } from "@/constants/projects"
import { MOTION_EASE } from "@/lib/motion"

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const shouldReduceMotion = useReducedMotion()
  const activeProject = ALL_PROJECTS[activeIndex]
  const projectNumber = String(activeIndex + 1).padStart(2, "0")
  const projectTotal = String(ALL_PROJECTS.length).padStart(2, "0")

  if (!activeProject) return null

  const selectProject = (index: number) => {
    setDirection(index >= activeIndex ? 1 : -1)
    setActiveIndex(index)
  }

  return (
    <div className="min-w-0">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={activeIndex}
          initial={shouldReduceMotion ? false : { opacity: 0, x: direction * 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * -20 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.38,
            ease: MOTION_EASE,
          }}
          className="grid min-w-0 grid-cols-1 items-center gap-7 overflow-x-clip py-1 lg:grid-cols-12 lg:gap-10 xl:gap-12"
        >
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-5 xl:col-span-4">
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
              {activeProject.category && (
                <span className="inline-flex min-h-8 max-w-full items-center rounded-full border border-[#38BDF8]/25 bg-[#38BDF8]/[0.07] px-3 font-mono text-[10px] uppercase tracking-[0.1em] text-[#38BDF8]">
                  {activeProject.category}
                </span>
              )}
              <span className="font-mono text-xs tracking-[0.16em] text-[#94A3B8]">
                <span className="text-[#F1F5F9]">{projectNumber}</span>
                <span className="px-1.5 text-[#1E293B]">/</span>
                {projectTotal}
              </span>
            </div>

            <h3 className="mt-4 min-w-0 break-words text-2xl font-semibold leading-tight tracking-tight text-[#F1F5F9] sm:text-3xl">
              {activeProject.title}
            </h3>
            <p className="mt-3 min-w-0 max-w-xl break-words text-sm leading-6 text-[#94A3B8] sm:text-base">
              {activeProject.description}
            </p>

            {activeProject.highlights && activeProject.highlights.length > 0 && (
              <ul className="mt-5 grid min-w-0 gap-2 sm:grid-cols-2">
                {activeProject.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex min-w-0 items-start gap-2 text-sm leading-5 text-[#F1F5F9]/90"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-[#38BDF8]"
                      size={15}
                    />
                    <span className="min-w-0 break-words">{highlight}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5 rounded-xl border border-[#1E293B] bg-[#0D131F] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
                Impacto
              </p>
              <p className="mt-1.5 min-w-0 max-w-xl break-words text-sm leading-5 text-[#F1F5F9]">
                {activeProject.impact}
              </p>
            </div>

            <details className="group mt-3 min-w-0 border-b border-[#1E293B]">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#7DD3FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] [&::-webkit-details-marker]:hidden">
                Ver análisis del proyecto
                <span aria-hidden="true" className="font-mono text-[#38BDF8] group-open:hidden">
                  +
                </span>
                <span aria-hidden="true" className="hidden font-mono text-[#38BDF8] group-open:inline">
                  −
                </span>
              </summary>
              <dl className="grid min-w-0 gap-3 pb-4 text-sm sm:grid-cols-2">
                <div className="min-w-0">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#38BDF8]">
                    Reto
                  </dt>
                  <dd className="mt-1 min-w-0 break-words leading-5 text-[#94A3B8]">
                    {activeProject.problem}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#38BDF8]">
                    Solución
                  </dt>
                  <dd className="mt-1 min-w-0 break-words leading-5 text-[#94A3B8]">
                    {activeProject.approach}
                  </dd>
                </div>
              </dl>
            </details>

            <ul
              aria-label="Tecnologías utilizadas"
              className="mt-4 flex min-w-0 flex-wrap gap-1.5"
            >
              {activeProject.technologies.map((technology) => (
                <li
                  key={technology}
                  className="max-w-full min-w-0 break-words rounded-md border border-[#1E293B] bg-[#0D131F] px-2 py-1 font-mono text-[10px] text-[#94A3B8]"
                >
                  {technology}
                </li>
              ))}
            </ul>

            {activeProject.demo && (
              <a
                href={activeProject.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-full border border-[#1E293B] px-4 py-2 text-sm font-medium text-[#F1F5F9] transition-colors duration-300 ease-out hover:border-[#38BDF8]/60 hover:text-[#7DD3FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                Ver proyecto en vivo
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            )}
          </div>

          <div className="order-1 min-w-0 lg:order-2 lg:col-span-7 xl:col-span-8">
            <div className="relative min-w-0 md:pb-10">
              <div className="overflow-hidden rounded-xl border border-[#1E293B] bg-[#0D131F] p-2 shadow-2xl shadow-black/20 sm:rounded-2xl sm:p-3">
                <div className="flex h-10 min-w-0 items-center gap-2 border-b border-[#1E293B] px-1 sm:px-2">
                  <div aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#1E293B]" />
                    <span className="h-2 w-2 rounded-full bg-[#38BDF8]/50" />
                    <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                  </div>
                  <div className="mx-auto flex h-6 min-w-0 max-w-[70%] flex-1 items-center justify-center gap-1.5 rounded-md border border-[#1E293B] bg-[#070B12] px-2 text-[10px] text-[#94A3B8]">
                    <LockKeyhole aria-hidden="true" className="shrink-0 text-[#38BDF8]" size={11} />
                    <span className="truncate">
                      {activeProject.demo
                        ? new URL(activeProject.demo).hostname
                        : "emmaweb.co"}
                    </span>
                  </div>
                  <span aria-hidden="true" className="w-5 shrink-0" />
                </div>
                <div className="relative aspect-video min-w-0 overflow-hidden rounded-b-lg bg-[#070B12] sm:rounded-b-xl">
                  <Image
                    src={activeProject.image}
                    alt={`Vista previa de ${activeProject.title}`}
                    fill
                    priority={activeIndex === 0}
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-contain object-center"
                  />
                </div>
              </div>

              {activeProject.mobileImage && (
                <div className="mx-auto mt-4 w-32 rounded-[1.75rem] border-[5px] border-[#1E293B] bg-[#070B12] p-1.5 md:absolute md:bottom-0 md:right-5 md:z-10 md:mt-0 md:w-36">
                  <div className="relative aspect-[9/19] overflow-hidden rounded-[1.2rem] bg-[#070B12]">
                    <Image
                      src={activeProject.mobileImage}
                      alt={`Vista móvil de ${activeProject.title}`}
                      fill
                      sizes="144px"
                      className="object-contain object-center"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-7 flex min-w-0 flex-col gap-4 border-t border-[#1E293B] pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#94A3B8]">
            Explorar
          </span>
          {ALL_PROJECTS.map((project, index) => {
            const isActive = index === activeIndex
            const number = String(index + 1).padStart(2, "0")

            return (
              <button
                key={project.title}
                type="button"
                aria-label={`Ver proyecto ${number}: ${project.title}`}
                aria-pressed={isActive}
                onClick={() => selectProject(index)}
                className={`relative isolate inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-3 font-mono text-xs transition-colors duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${
                  isActive
                    ? "border-[#38BDF8] text-[#070B12]"
                    : "border-[#1E293B] bg-[#0D131F] text-[#94A3B8] hover:border-[#38BDF8]/60 hover:text-[#7DD3FC]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectPill"
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-full bg-[#38BDF8]"
                    transition={{ duration: 0.32, ease: MOTION_EASE }}
                  />
                )}
                <span className="relative">{number}</span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => selectProject((activeIndex + 1) % ALL_PROJECTS.length)}
          className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-5 py-2 text-sm font-semibold text-[#070B12] transition-colors duration-300 ease-out hover:bg-[#7DD3FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:w-auto"
        >
          Siguiente proyecto <ArrowRight aria-hidden="true" size={16} />
        </button>
      </div>
    </div>
  )
}
