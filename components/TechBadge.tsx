import { technologies } from "@/lib/utils";

export const TechBadge = ({ tech }: { tech: string }) => {
    const techConfig = technologies.find(
        (t) => t.name.toLowerCase() === tech.toLowerCase()
    );

    const dotColor = techConfig ? techConfig.color : "bg-muted-foreground";

    return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm border border-border/60 bg-muted/20 text-[11px] font-medium text-muted-foreground transition-colors duration-300 ease-out hover:text-foreground hover:border-border">
            <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
            {tech}
        </span>
    );
};