import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Environment art portfolio featuring a gas station, research laboratory, forest shrine, and stylized environment.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        label="Portfolio"
        title="Projects"
        description="Four personal environment projects — a gas station, research laboratory, forest shrine, and stylized outdoor scene — each built to practice a different aspect of environment art."
      />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
