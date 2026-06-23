import { skillCategories, skills } from "@/data/portfolio";

export default function SkillsSection() {
  const categories = Object.keys(skillCategories) as Array<
    keyof typeof skillCategories
  >;

  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-accent">
            Toolkit
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
            Skills & Tools
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-muted">
            The software I use across modeling, texturing, real-time assembly,
            and portfolio presentation.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const categorySkills = skills.filter(
              (s) => s.category === category,
            );

            return (
              <div
                key={category}
                className="rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/20"
              >
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-accent">
                  {skillCategories[category]}
                </h3>
                <ul className="mt-4 space-y-2">
                  {categorySkills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center gap-2 text-sm text-muted"
                    >
                      <span className="h-1 w-1 rounded-full bg-accent/60" />
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
