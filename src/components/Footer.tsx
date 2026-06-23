import Link from "next/link";
import { siteConfig } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border/60 bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-foreground">
            {siteConfig.name}
          </p>
          <p className="text-xs text-muted">{siteConfig.title}</p>
        </div>

        <div className="flex items-center gap-6">
          <Link
            href="/projects"
            className="text-xs text-muted transition-colors hover:text-accent"
          >
            Projects
          </Link>
          <Link
            href="/about"
            className="text-xs text-muted transition-colors hover:text-accent"
          >
            About
          </Link>
          <a
            href={siteConfig.artStation}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted transition-colors hover:text-accent"
          >
            ArtStation
          </a>
        </div>

        <p className="text-xs text-muted">
          &copy; {year} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
