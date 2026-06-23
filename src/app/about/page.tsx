import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import {
  aboutIntro,
  experience,
  siteConfig,
  softwareSkills,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name}, a junior ${siteConfig.title} building a portfolio in environment art and real-time workflows.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About"
        title={`Hi, I'm ${siteConfig.name.split(" ")[0]}`}
        description={`I'm a ${siteConfig.title} developing my skills through personal projects, material studies, and Unreal Engine scene work.`}
      />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Introduction
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
                {aboutIntro.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Software Skills
              </h2>
              <p className="mt-2 text-sm text-muted">
                Proficiency based on personal project work and ongoing study.
              </p>
              <div className="mt-6 space-y-5">
                {softwareSkills.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">
                        {skill.name}
                      </span>
                      <span className="text-xs text-muted">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-surface-elevated">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-accent-dim to-accent transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-surface/50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-2xl font-bold text-foreground">
            Background
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            My path so far has been built through hands-on project work and
            structured self-study rather than studio experience.
          </p>
          <div className="mt-10 space-y-0">
            {experience.map((job, index) => (
              <div
                key={`${job.company}-${job.period}`}
                className={`relative border-l-2 border-border pl-8 pb-10 ${
                  index === experience.length - 1 ? "pb-0" : ""
                }`}
              >
                <span className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-accent" />
                <p className="text-xs font-medium uppercase tracking-wider text-accent">
                  {job.period}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-foreground">
                  {job.role}
                </h3>
                <p className="text-sm font-medium text-muted">{job.company}</p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  {job.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
