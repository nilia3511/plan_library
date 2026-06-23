import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { siteConfig, socialLinks } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name} for freelance or full-time environment art opportunities.`,
};

const iconMap: Record<string, React.ReactNode> = {
  Email: (
    <svg
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
      />
    </svg>
  ),
  ArtStation: (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2L2 19.5h20L12 2zm0 3.5L18.5 18H5.5L12 5.5z" />
    </svg>
  ),
  GitHub: (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.395-.135-.345-.72-1.395-1.23-1.665-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  ),
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        title="Let's Connect"
        description="Interested in collaborating on a project or discussing a role? Reach out through any of the channels below — I typically respond within 48 hours."
      />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.label === "Email" ? undefined : "_blank"}
                rel={
                  link.label === "Email"
                    ? undefined
                    : "noopener noreferrer"
                }
                className="group rounded-xl border border-border bg-surface p-8 transition-all duration-300 hover:border-accent/30 hover:bg-surface-elevated glow-accent"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
                  {iconMap[link.label]}
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-foreground transition-colors group-hover:text-accent">
                  {link.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {link.description}
                </p>
                <p className="mt-4 text-sm font-medium text-accent">
                  {link.label === "Email"
                    ? siteConfig.email
                    : `Visit ${link.label} →`}
                </p>
              </a>
            ))}
          </div>

          <div className="mt-16 rounded-xl border border-border bg-surface/50 p-8 text-center md:p-12">
            <h2 className="font-display text-2xl font-bold text-foreground">
              Open to Opportunities
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted">
              Currently seeking junior environment art roles, internships, and
              collaborative projects. Open to remote and on-site opportunities.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-8 inline-flex items-center justify-center rounded-lg bg-accent px-8 py-3 text-sm font-semibold text-background transition-colors hover:bg-accent-dim"
            >
              Send an Email
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
