import Link from "next/link";
import { focusAreas, siteConfig } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg" aria-hidden="true" />
      <div
        className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <p className="animate-fade-up mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Open to Opportunities
          </p>

          <h1 className="animate-fade-up-delay-1 font-display text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl">
            {siteConfig.name}
          </h1>

          <p className="animate-fade-up-delay-1 mt-3 font-display text-xl font-medium text-accent md:text-2xl">
            {siteConfig.title}
          </p>

          <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            {siteConfig.tagline}. I work across exterior, interior, natural,
            and stylized environments using real-time game art workflows.
          </p>

          <div className="animate-fade-up-delay-3 mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-accent-dim"
            >
              View Projects
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-surface-elevated px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/30 hover:bg-surface"
            >
              About Me
            </Link>
          </div>
        </div>

        <div className="mt-16 border-t border-border/60 pt-10">
          <p className="text-xs font-medium uppercase tracking-widest text-muted">
            Current Focus
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {focusAreas.map((area) => (
              <span
                key={area}
                className="rounded-lg border border-border bg-surface px-4 py-2 text-sm text-foreground"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
