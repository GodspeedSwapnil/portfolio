import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { createPageMetadata } from "@/lib/seo";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return createPageMetadata({
    title: project.name,
    description: project.shortSummary,
    canonicalPath: `/projects/${project.slug}`,
  });
}

function formatStatus(status: (typeof projects)[number]["status"]) {
  return status === "in-progress"
    ? "In progress"
    : status.charAt(0).toUpperCase() + status.slice(1);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <article aria-labelledby="page-title" className="max-w-content mx-auto">
        <header className="border-border-subtle bg-surface border px-5 py-7 sm:px-8 sm:py-10">
          <p className="text-sand font-mono text-xs tracking-widest">WORKSHOP / PROJECT RECORD</p>
          <h1
            id="page-title"
            className="font-pixel text-cream mt-4 text-4xl leading-tight sm:text-5xl"
          >
            {project.name}
          </h1>
          <p className="text-cream max-w-reading mt-5 font-sans text-base leading-relaxed sm:text-lg">
            {project.shortSummary}
          </p>
        </header>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <section
            aria-labelledby="description-heading"
            className="border-border-subtle bg-surface-raised border p-5 sm:p-8"
          >
            <p className="text-sand font-mono text-xs tracking-widest">01 / DETAILS</p>
            <h2 id="description-heading" className="font-pixel text-cream mt-3 text-2xl">
              Project overview
            </h2>
            <p className="text-cream max-w-reading mt-5 font-sans leading-relaxed">
              {project.description}
            </p>
          </section>

          <aside
            aria-label="Project metadata"
            className="border-border-subtle bg-surface-raised border p-5 sm:p-7"
          >
            <p className="text-sand font-mono text-xs tracking-widest">02 / RECORD DATA</p>
            <dl className="mt-5 grid gap-5">
              <div>
                <dt className="text-sand font-mono text-xs tracking-wide">ROLE</dt>
                <dd className="text-cream mt-1 font-sans">{project.role}</dd>
              </div>
              <div>
                <dt className="text-sand font-mono text-xs tracking-wide">STATUS</dt>
                <dd className="text-cream mt-1 font-sans">{formatStatus(project.status)}</dd>
              </div>
            </dl>

            {project.githubUrl || project.liveDemoUrl ? (
              <nav aria-label="Project links" className="mt-6">
                <p className="text-sand font-mono text-xs tracking-wide">LINKS</p>
                <ul className="mt-3 grid gap-3">
                  {project.githubUrl ? (
                    <li>
                      <a
                        href={project.githubUrl}
                        rel="noopener noreferrer"
                        target="_blank"
                        className="text-cream decoration-sand hover:text-sand font-sans text-sm underline underline-offset-4"
                      >
                        View source on GitHub
                      </a>
                    </li>
                  ) : null}
                  {project.liveDemoUrl ? (
                    <li>
                      <a
                        href={project.liveDemoUrl}
                        rel="noopener noreferrer"
                        target="_blank"
                        className="text-cream decoration-sand hover:text-sand font-sans text-sm underline underline-offset-4"
                      >
                        Open live demo
                      </a>
                    </li>
                  ) : null}
                </ul>
              </nav>
            ) : null}
          </aside>
        </div>

        <section
          aria-labelledby="technology-heading"
          className="border-border-subtle mt-6 border p-5 sm:p-7"
        >
          <p className="text-sand font-mono text-xs tracking-widest">03 / TECHNOLOGIES</p>
          <h2 id="technology-heading" className="font-pixel text-cream mt-3 text-2xl">
            Technology stack
          </h2>
          <ul
            aria-label={`Technologies used in ${project.name}`}
            className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {project.technologies.map((technology) => (
              <li
                key={technology}
                className="border-border-subtle bg-surface-inset text-cream border px-4 py-3 font-mono text-sm"
              >
                {technology}
              </li>
            ))}
          </ul>
        </section>

        <nav aria-label="Project navigation" className="border-border-subtle mt-6 border-t pt-5">
          <Link
            href="/projects"
            className="text-cream decoration-sand hover:text-sand font-sans text-sm font-medium underline underline-offset-4"
          >
            Return to projects
          </Link>
        </nav>
      </article>
    </main>
  );
}
