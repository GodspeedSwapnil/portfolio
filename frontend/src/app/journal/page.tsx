import type { Metadata } from "next";
import { existsSync } from "node:fs";
import Link from "next/link";
import { join } from "node:path";
import { contact } from "@/data/contact";
import { education } from "@/data/education";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { resume } from "@/data/resume";
import { skills } from "@/data/skills";
import type { SkillCategory } from "@/data/types";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Journal",
  description:
    "Professional directory for Swapnil Mukherjee: profile, education, skills, projects, contact and resume.",
  canonicalPath: "/journal",
});

const skillGroups: readonly {
  category: SkillCategory;
  title: string;
}[] = [
  { category: "language", title: "Languages" },
  { category: "backend", title: "Backend" },
  { category: "frontend", title: "Frontend" },
  { category: "database", title: "Databases" },
  { category: "tool", title: "Tools" },
  { category: "other", title: "Other" },
];

function formatStatus(status: (typeof projects)[number]["status"]) {
  return status === "in-progress"
    ? "In progress"
    : status.charAt(0).toUpperCase() + status.slice(1);
}

export default function JournalPage() {
  const visibleSkillGroups = skillGroups
    .map((group) => ({
      ...group,
      entries: skills.filter((skill) => skill.category === group.category),
    }))
    .filter((group) => group.entries.length > 0);
  const resumeAvailable =
    resume.documentPath !== undefined &&
    existsSync(join(process.cwd(), "public", resume.documentPath.slice(1)));

  return (
    <main className="flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <article aria-labelledby="page-title" className="max-w-content mx-auto">
        <header className="border-border-subtle bg-surface border px-5 py-7 sm:px-8 sm:py-10">
          <p className="text-sand font-mono text-xs tracking-widest">
            JOURNAL / PROFESSIONAL DIRECTORY
          </p>
          <h1
            id="page-title"
            className="font-pixel text-cream mt-4 text-4xl leading-tight sm:text-5xl"
          >
            Journal
          </h1>
          <p className="text-cream max-w-reading mt-5 font-sans text-base leading-relaxed sm:text-lg">
            A direct index of professional information and project records.
          </p>
          <nav aria-label="Journal sections" className="border-border-subtle mt-7 border-t pt-5">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              <li>
                <a
                  href="#profile"
                  className="text-cream decoration-sand hover:text-sand font-sans text-sm font-medium underline underline-offset-4"
                >
                  Profile
                </a>
              </li>
              <li>
                <a
                  href="#education"
                  className="text-cream decoration-sand hover:text-sand font-sans text-sm font-medium underline underline-offset-4"
                >
                  Education
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  className="text-cream decoration-sand hover:text-sand font-sans text-sm font-medium underline underline-offset-4"
                >
                  Skills
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="text-cream decoration-sand hover:text-sand font-sans text-sm font-medium underline underline-offset-4"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-cream decoration-sand hover:text-sand font-sans text-sm font-medium underline underline-offset-4"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#resume"
                  className="text-cream decoration-sand hover:text-sand font-sans text-sm font-medium underline underline-offset-4"
                >
                  Resume
                </a>
              </li>
            </ul>
          </nav>
        </header>

        <div className="mt-6 grid gap-6">
          <section
            id="profile"
            aria-labelledby="profile-heading"
            className="border-border-subtle bg-surface-raised border p-5 sm:p-8"
          >
            <p className="text-sand font-mono text-xs tracking-widest">01 / PLAYER PROFILE</p>
            <h2 id="profile-heading" className="font-pixel text-cream mt-3 text-2xl sm:text-3xl">
              {profile.name}
            </h2>
            {profile.professionalHeadline ? (
              <p className="text-moss mt-3 font-mono text-sm">{profile.professionalHeadline}</p>
            ) : null}
            {profile.shortIntroduction ? (
              <p className="text-cream max-w-reading mt-4 font-sans leading-relaxed">
                {profile.shortIntroduction}
              </p>
            ) : null}
            {profile.interests && profile.interests.length > 0 ? (
              <div className="mt-5">
                <h3 className="text-sand font-mono text-xs tracking-wide">
                  PROFESSIONAL INTERESTS
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {profile.interests.map((interest) => (
                    <li
                      key={interest}
                      className="border-border-subtle bg-surface-inset text-cream border px-3 py-2 font-mono text-xs"
                    >
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <Link
              href="/about"
              className="text-cream decoration-sand hover:text-sand mt-5 inline-block font-sans text-sm font-medium underline underline-offset-4"
            >
              Full profile and education
            </Link>
          </section>

          <section
            id="education"
            aria-labelledby="education-heading"
            className="border-border-subtle bg-surface-raised border p-5 sm:p-8"
          >
            <p className="text-sand font-mono text-xs tracking-widest">02 / EDUCATION</p>
            <h2 id="education-heading" className="font-pixel text-cream mt-3 text-2xl">
              Education
            </h2>
            {education.length > 0 ? (
              <ul className="mt-5 grid gap-4 md:grid-cols-2">
                {education.map((entry, index) => (
                  <li
                    key={`${entry.institution ?? "education"}-${index}`}
                    className="border-border-subtle bg-surface-inset border p-4"
                  >
                    {entry.institution ? (
                      <h3 className="text-cream font-sans text-lg font-semibold">
                        {entry.institution}
                      </h3>
                    ) : null}
                    {entry.degree || entry.fieldOfStudy ? (
                      <p className="text-cream mt-2 font-sans">
                        {[entry.degree, entry.fieldOfStudy].filter(Boolean).join(" in ")}
                      </p>
                    ) : null}
                    {entry.endDate ? (
                      <p className="text-sand mt-2 font-mono text-xs">{entry.endDate}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-cream mt-4 font-sans">
                No education records are currently listed.
              </p>
            )}
          </section>

          <section
            id="skills"
            aria-labelledby="skills-heading"
            className="border-border-subtle bg-surface-raised border p-5 sm:p-8"
          >
            <p className="text-sand font-mono text-xs tracking-widest">03 / LIBRARY</p>
            <h2 id="skills-heading" className="font-pixel text-cream mt-3 text-2xl">
              Skills
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleSkillGroups.map((group) => (
                <section
                  key={group.category}
                  aria-labelledby={`journal-${group.category}-heading`}
                  className="border-border-subtle bg-surface-inset border p-4"
                >
                  <h3
                    id={`journal-${group.category}-heading`}
                    className="text-sand font-mono text-xs tracking-wide"
                  >
                    {group.title}
                  </h3>
                  <ul className="mt-3 grid gap-2">
                    {group.entries.map((skill) => (
                      <li key={skill.name} className="text-cream font-sans text-sm">
                        {skill.name}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <Link
              href="/skills"
              className="text-cream decoration-sand hover:text-sand mt-5 inline-block font-sans text-sm font-medium underline underline-offset-4"
            >
              Browse skills destination
            </Link>
          </section>

          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="border-border-subtle bg-surface-raised border p-5 sm:p-8"
          >
            <p className="text-sand font-mono text-xs tracking-widest">04 / WORKSHOP</p>
            <h2 id="projects-heading" className="font-pixel text-cream mt-3 text-2xl">
              Projects
            </h2>
            <ol className="mt-5 grid gap-4 md:grid-cols-2">
              {projects.map((project) => (
                <li key={project.slug} className="border-border-subtle bg-surface-inset border p-4">
                  <h3 className="font-pixel text-cream text-xl">{project.name}</h3>
                  <p className="text-cream mt-3 font-sans leading-relaxed">
                    {project.shortSummary}
                  </p>
                  <p className="text-sand mt-3 font-mono text-xs">
                    {project.role} / {formatStatus(project.status)}
                  </p>
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`Read ${project.name} project details`}
                    className="text-cream decoration-sand hover:text-sand mt-4 inline-block font-sans text-sm font-medium underline underline-offset-4"
                  >
                    Read project record
                  </Link>
                </li>
              ))}
            </ol>
            <Link
              href="/projects"
              className="text-cream decoration-sand hover:text-sand mt-5 inline-block font-sans text-sm font-medium underline underline-offset-4"
            >
              Browse all projects
            </Link>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <section
              id="contact"
              aria-labelledby="contact-heading"
              className="border-border-subtle bg-surface-raised border p-5 sm:p-7"
            >
              <p className="text-sand font-mono text-xs tracking-widest">05 / GUILD HALL</p>
              <h2 id="contact-heading" className="font-pixel text-cream mt-3 text-2xl">
                Contact
              </h2>
              {contact.methods.length > 0 ? (
                <ul className="mt-4 grid gap-3">
                  {contact.methods.map((method) => {
                    const displayValue =
                      method.type === "email" && method.url.startsWith("mailto:")
                        ? method.url.slice("mailto:".length)
                        : method.url;

                    return (
                      <li key={`${method.type}-${method.url}`}>
                        <a
                          href={method.url}
                          aria-label={`${method.label}: ${displayValue}`}
                          className="text-cream decoration-sand hover:text-sand font-sans text-sm break-all underline underline-offset-4"
                        >
                          {displayValue}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-cream mt-4 font-sans">
                  Professional contact details are available upon request.
                </p>
              )}
              <Link
                href="/contact"
                className="text-cream decoration-sand hover:text-sand mt-5 inline-block font-sans text-sm font-medium underline underline-offset-4"
              >
                Open contact destination
              </Link>
            </section>

            <section
              id="resume"
              aria-labelledby="resume-heading"
              className="border-border-subtle bg-surface-raised border p-5 sm:p-7"
            >
              <p className="text-sand font-mono text-xs tracking-widest">06 / RECORDS ROOM</p>
              <h2 id="resume-heading" className="font-pixel text-cream mt-3 text-2xl">
                Resume
              </h2>
              <p className="text-cream mt-4 font-sans leading-relaxed">
                Visit the resume destination for document availability.
              </p>
              <ul className="mt-5 flex flex-wrap gap-4">
                <li>
                  <Link
                    href="/resume"
                    className="text-cream decoration-sand hover:text-sand font-sans text-sm font-medium underline underline-offset-4"
                  >
                    Resume destination
                  </Link>
                </li>
                {resumeAvailable && resume.documentPath ? (
                  <li>
                    <a
                      href={resume.documentPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open resume PDF in a new tab"
                      className="text-cream decoration-sand hover:text-sand font-sans text-sm font-medium underline underline-offset-4"
                    >
                      Open resume PDF
                    </a>
                  </li>
                ) : null}
              </ul>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
