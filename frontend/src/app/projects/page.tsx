import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description: "Software engineering projects by Swapnil Mukherjee.",
  canonicalPath: "/projects",
});

function formatStatus(status: (typeof projects)[number]["status"]) {
  return status === "in-progress"
    ? "In progress"
    : status.charAt(0).toUpperCase() + status.slice(1);
}

export default function ProjectsPage() {
  return (
    <main className="flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <article aria-labelledby="page-title" className="max-w-content mx-auto">
        <header className="border-border-subtle bg-surface border px-5 py-7 sm:px-8 sm:py-10">
          <p className="text-sand font-mono text-xs tracking-widest">WORKSHOP / PROJECT ARCHIVE</p>
          <h1
            id="page-title"
            className="font-pixel text-cream mt-4 text-4xl leading-tight sm:text-5xl"
          >
            Projects
          </h1>
          <p className="text-cream max-w-reading mt-5 font-sans text-base leading-relaxed sm:text-lg">
            Backend, full-stack and browser engineering projects from the portfolio archive.
          </p>
        </header>

        <ol className="mt-6 grid gap-6">
          {projects.map((project, index) => (
            <li key={project.slug} className="border-border-subtle bg-surface-raised border">
              <article className="grid md:grid-cols-[11rem_1fr]">
                <div className="border-border-subtle bg-surface-inset border-b p-5 md:border-r md:border-b-0">
                  <p className="text-sand font-mono text-xs tracking-widest">
                    {String(index + 1).padStart(2, "0")} / PROJECT
                  </p>
                  <p className="text-moss mt-4 font-mono text-xs tracking-wide">
                    {formatStatus(project.status).toUpperCase()}
                  </p>
                </div>

                <div className="p-5 sm:p-7">
                  <h2 className="font-pixel text-cream text-2xl sm:text-3xl">{project.name}</h2>
                  <p className="text-cream max-w-reading mt-4 font-sans leading-relaxed">
                    {project.shortSummary}
                  </p>

                  <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <dt className="text-sand font-mono text-xs tracking-wide">ROLE</dt>
                      <dd className="text-cream mt-1 font-sans">{project.role}</dd>
                    </div>
                    <div>
                      <dt className="text-sand font-mono text-xs tracking-wide">STATUS</dt>
                      <dd className="text-cream mt-1 font-sans">{formatStatus(project.status)}</dd>
                    </div>
                  </dl>

                  <div className="mt-5">
                    <p className="text-sand font-mono text-xs tracking-wide">TECHNOLOGIES</p>
                    <ul
                      aria-label={`Technologies used in ${project.name}`}
                      className="mt-3 flex flex-wrap gap-2"
                    >
                      {project.technologies.map((technology) => (
                        <li
                          key={technology}
                          className="border-border-subtle bg-surface-inset text-cream border px-3 py-2 font-mono text-xs"
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`View ${project.name} project details`}
                    className="bg-interactive text-interactive-foreground hover:bg-interactive-hover hover:text-interactive-hover-foreground border-moss mt-6 inline-flex min-h-11 items-center border px-4 py-2 font-mono text-xs font-medium tracking-wide transition-colors"
                  >
                    Open project details
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ol>

        <nav aria-label="Related destinations" className="border-border-subtle mt-6 border-t pt-5">
          <p className="text-sand font-mono text-xs tracking-widest">RELATED DESTINATIONS</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            <li>
              <Link
                href="/skills"
                className="text-cream decoration-sand hover:text-sand font-sans text-sm font-medium underline underline-offset-4"
              >
                Skills and technologies
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="text-cream decoration-sand hover:text-sand font-sans text-sm font-medium underline underline-offset-4"
              >
                About and education
              </Link>
            </li>
            <li>
              <Link
                href="/journal"
                className="text-cream decoration-sand hover:text-sand font-sans text-sm font-medium underline underline-offset-4"
              >
                Journal
              </Link>
            </li>
          </ul>
        </nav>
      </article>
    </main>
  );
}
