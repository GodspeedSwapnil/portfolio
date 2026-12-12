import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "SWAPNIL.EXE — Swapnil Mukherjee",
  description: profile.shortIntroduction,
};

const destinations = [
  {
    name: "Player's Home",
    href: "/about",
    purpose: "Profile and education",
    marker: "01",
    icon: "home",
    surface: "bg-surface",
  },
  {
    name: "Workshop",
    href: "/projects",
    purpose: "Projects and technical work",
    marker: "02",
    icon: "workshop",
    surface: "bg-surface-raised",
  },
  {
    name: "Library",
    href: "/skills",
    purpose: "Skills and technologies",
    marker: "03",
    icon: "library",
    surface: "bg-surface-raised",
  },
  {
    name: "Guild Hall",
    href: "/contact",
    purpose: "Contact and professional links",
    marker: "04",
    icon: "guild",
    surface: "bg-surface",
  },
] as const;

function LocationIcon({ kind }: { kind: (typeof destinations)[number]["icon"] }) {
  if (kind === "home") {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="size-10">
        <path d="M4 14 16 4l12 10v14H4V14Z" className="stroke-sand" strokeWidth="3" />
        <path d="M13 28V18h6v10" className="stroke-moss" strokeWidth="3" />
      </svg>
    );
  }

  if (kind === "workshop") {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="size-10">
        <path
          d="M4 27h24M7 27V14l9-8 9 8v13M12 27v-8h8v8"
          className="stroke-sand"
          strokeWidth="3"
        />
        <path d="m20 9 4-4 4 4-4 4" className="stroke-moss" strokeWidth="3" />
      </svg>
    );
  }

  if (kind === "library") {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="size-10">
        <path
          d="M4 7h10c2 0 3 1 3 3v17c0-2-1-3-3-3H4V7ZM28 7H18c-1 0-1 1-1 3v17c0-2 1-3 3-3h8V7Z"
          className="stroke-sand"
          strokeWidth="3"
        />
        <path d="M8 12h5m8 0h3m-16 5h5m8 0h3" className="stroke-moss" strokeWidth="2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="size-10">
      <path d="M4 28V9l12-5 12 5v19H4Z" className="stroke-sand" strokeWidth="3" />
      <path d="M12 28V16h8v12M9 11h2m10 0h2" className="stroke-moss" strokeWidth="3" />
    </svg>
  );
}

function formatStatus(status: (typeof projects)[number]["status"]) {
  return status === "in-progress"
    ? "In progress"
    : status.charAt(0).toUpperCase() + status.slice(1);
}

export default function Home() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <main className="flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="max-w-content mx-auto">
        <section
          aria-labelledby="hero-title"
          className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] lg:items-center lg:gap-12"
        >
          <div className="max-w-reading">
            <p className="text-sand font-mono text-xs tracking-[0.2em]">
              PLAYER ONE / PORTFOLIO WORLD
            </p>
            <p className="font-pixel text-moss mt-5 text-2xl tracking-wide sm:text-3xl">
              SWAPNIL.EXE
            </p>
            <h1
              id="hero-title"
              className="font-pixel text-cream mt-2 text-4xl leading-tight sm:text-5xl lg:text-6xl"
            >
              {profile.name}
            </h1>
            {profile.professionalHeadline ? (
              <p className="text-sand mt-5 font-mono text-sm tracking-wide sm:text-base">
                {profile.professionalHeadline}
              </p>
            ) : null}
            {profile.shortIntroduction ? (
              <p className="text-cream max-w-reading mt-5 font-sans text-base leading-relaxed sm:text-lg">
                {profile.shortIntroduction}
              </p>
            ) : null}
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="bg-interactive text-interactive-foreground hover:bg-interactive-hover hover:text-interactive-hover-foreground border-moss inline-flex min-h-12 items-center border px-5 py-3 font-mono text-xs font-medium tracking-wide transition-colors"
              >
                Explore Projects
              </Link>
              <Link
                href="/resume"
                className="border-border text-cream hover:bg-surface-raised inline-flex min-h-12 items-center border px-5 py-3 font-mono text-xs font-medium tracking-wide transition-colors"
              >
                View Resume
              </Link>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="border-border-subtle bg-surface-inset relative min-h-52 overflow-hidden border p-5 sm:min-h-64 sm:p-7"
          >
            <div className="absolute inset-0 [background-image:linear-gradient(to_right,var(--color-forest)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-forest)_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />
            <div className="border-sand bg-surface absolute top-8 left-8 size-14 border-4" />
            <div className="border-moss bg-surface-raised absolute top-12 right-10 size-7 border-4" />
            <div className="border-moss bg-surface-raised absolute bottom-10 left-1/3 size-8 border-4" />
            <div className="border-sand bg-surface absolute right-1/4 bottom-7 size-12 border-4" />
            <div className="border-moss absolute top-1/2 left-1/4 h-1 w-1/2 -translate-y-1/2 border-t-2 border-dashed" />
            <div className="border-moss absolute top-1/4 right-1/3 h-1/2 border-l-2 border-dashed" />
            <div className="border-border-subtle absolute right-5 bottom-4 left-5 flex items-center justify-between border-t pt-3">
              <span className="text-sand font-mono text-[0.65rem] tracking-widest">
                OVERWORLD / CENTRAL DISTRICT
              </span>
              <span className="text-moss font-mono text-xs">N 01</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="world-heading" className="mt-12 sm:mt-16">
          <div className="border-border-subtle flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sand font-mono text-xs tracking-widest">
                WORLD MAP / DESTINATIONS
              </p>
              <h2 id="world-heading" className="font-pixel text-cream mt-2 text-3xl sm:text-4xl">
                Choose a location
              </h2>
            </div>
            <p className="text-sand font-mono text-xs">FOUR ROUTES / DIRECT ACCESS</p>
          </div>

          <div className="border-border-subtle bg-surface-inset relative mt-5 overflow-hidden border p-4 sm:p-6 lg:p-8">
            <div
              aria-hidden="true"
              className="absolute inset-0 [background-image:linear-gradient(to_right,var(--color-forest)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-forest)_1px,transparent_1px)] [background-size:32px_32px] opacity-30"
            />
            <svg
              viewBox="0 0 1000 500"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden size-full md:block"
            >
              <path
                d="M250 125H500V375H750M500 125H750"
                fill="none"
                className="stroke-moss"
                strokeWidth="3"
                strokeDasharray="8 12"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <ol className="relative grid gap-4 sm:grid-cols-2 lg:gap-6">
              {destinations.map((destination) => (
                <li key={destination.href}>
                  <Link
                    href={destination.href}
                    className={`group ${destination.surface} border-border-subtle hover:border-moss flex min-h-36 items-center gap-4 border p-4 transition-colors focus-visible:outline-offset-4 sm:min-h-40 sm:gap-5 sm:p-6`}
                  >
                    <span className="shrink-0">
                      <LocationIcon kind={destination.icon} />
                    </span>
                    <span className="min-w-0">
                      <span className="text-moss block font-mono text-xs tracking-widest">
                        LOCATION {destination.marker}
                      </span>
                      <span className="font-pixel text-cream mt-2 block text-xl sm:text-2xl">
                        {destination.name}
                      </span>
                      <span className="text-sand mt-1 block font-sans text-sm leading-relaxed">
                        {destination.purpose}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-sand ml-auto self-start font-mono text-lg transition-transform group-hover:translate-x-1"
                    >
                      ↗
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="featured-heading" className="mt-12 sm:mt-16">
          <div className="border-border-subtle flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sand font-mono text-xs tracking-widest">
                WORKSHOP / FEATURED RECORDS
              </p>
              <h2 id="featured-heading" className="font-pixel text-cream mt-2 text-3xl sm:text-4xl">
                Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-cream decoration-sand hover:text-sand w-fit font-sans text-sm font-medium underline underline-offset-4"
            >
              View the complete archive
            </Link>
          </div>

          {featuredProjects.length > 0 ? (
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {featuredProjects.map((project, index) => (
                <li key={project.slug}>
                  <article className="border-border-subtle bg-surface-raised h-full border p-5 sm:p-6">
                    <p className="text-sand font-mono text-xs tracking-widest">
                      RECORD {String(index + 1).padStart(2, "0")} /{" "}
                      {formatStatus(project.status).toUpperCase()}
                    </p>
                    <h3 className="font-pixel text-cream mt-3 text-xl sm:text-2xl">
                      {project.name}
                    </h3>
                    <p className="text-cream mt-3 font-sans leading-relaxed">
                      {project.shortSummary}
                    </p>
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`View ${project.name} project details`}
                      className="text-cream decoration-sand hover:text-sand mt-5 inline-block font-sans text-sm font-medium underline underline-offset-4"
                    >
                      Open project record
                    </Link>
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-cream mt-5 font-sans">No featured projects are currently listed.</p>
          )}
        </section>
      </div>
    </main>
  );
}
