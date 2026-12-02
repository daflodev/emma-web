import { ProjectCard } from "@/components/project-card"
import { ALL_PROJECTS } from "@/constants/projects"

export function ProjectsSection() {
  return (
    <div className="space-y-7">
      {ALL_PROJECTS.map((project, index) => (
        <ProjectCard key={project.title} project={project} index={index} />
      ))}
    </div>
  )
}
