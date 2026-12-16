import { ProjectCard } from "@/components/project-card"
import { ALL_PROJECTS } from "@/constants/projects"

export function ProjectsSection() {
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 sm:gap-6 md:grid-cols-2">
      {ALL_PROJECTS.map((project, index) => (
        <ProjectCard key={project.title} project={project} index={index} />
      ))}
    </div>
  )
}