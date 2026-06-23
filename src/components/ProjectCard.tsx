import Link from "next/link";
import type { Project } from "@/data/types";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export default function ProjectCard({
  project,
  featured = false,
}: ProjectCardProps) {
  return (
    <article
      className={`group overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 ${
        featured ? "md:col-span-1" : ""
      }`}
    >
      <div
        className={`relative aspect-video bg-gradient-to-br ${project.gradient} overflow-hidden`}
      >
        <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/10" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-3xl font-bold text-white/20 transition-transform duration-300 group-hover:scale-110 md:text-4xl">
            {project.title
              .split(" ")
              .map((word) => word[0])
              .join("")}
          </span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
          <span className="text-xs font-medium text-white/70">
            {project.year}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-border bg-surface-elevated px-2.5 py-0.5 text-xs text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function ProjectCardLink({ project }: { project: Project }) {
  return (
    <Link href="/projects" className="block">
      <ProjectCard project={project} />
    </Link>
  );
}
