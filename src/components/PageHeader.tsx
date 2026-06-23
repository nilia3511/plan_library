interface PageHeaderProps {
  label: string;
  title: string;
  description: string;
}

export default function PageHeader({
  label,
  title,
  description,
}: PageHeaderProps) {
  return (
    <div className="relative overflow-hidden border-b border-border/60 bg-surface/50 py-16 md:py-20">
      <div className="absolute inset-0 grid-bg" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-6">
        <p className="text-xs font-medium uppercase tracking-widest text-accent">
          {label}
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-foreground md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          {description}
        </p>
      </div>
    </div>
  );
}
