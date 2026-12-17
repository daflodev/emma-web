import { technologies } from "@/lib/utils"

export function TechLogos() {
  return (
    <div className="w-full min-w-0">
      <div className="flex w-full min-w-0 flex-wrap gap-2 sm:gap-3">
        {technologies.map((tech) => (
          <div
            key={tech.name}
            title={tech.note}
            aria-label={tech.note ? `${tech.name}: ${tech.note}` : tech.name}
            className="flex min-w-0 items-center gap-2 rounded-full border border-[#1E293B] bg-[#0D131F] px-3 py-1.5 transition-colors duration-300 ease-out hover:border-[#7DD3FC]/30 sm:gap-2.5 sm:px-4 sm:py-2"
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 shrink-0 rounded-full ${tech.color}`}
            />
            <span className="min-w-0 break-words text-xs font-medium tracking-wide text-[#F1F5F9] sm:text-sm">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
