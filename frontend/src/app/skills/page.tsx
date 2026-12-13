import type { Metadata } from "next";
import Link from "next/link";
import type { SkillCategory } from "@/data/types";
import { skills } from "@/data/skills";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Skills",
  description: "Technical skills and tools used in software engineering projects.",
  canonicalPath: "/skills",
});

const skillGroups: readonly {
  category: SkillCategory;
  title: string;
  code: string;
}[] = [
  { category: "language", title: "Languages", code: "01" },
  { category: "backend", title: "Backend", code: "02" },
  { category: "frontend", title: "Frontend", code: "03" },
  { category: "database", title: "Databases", code: "04" },
  { category: "tool", title: "Tools", code: "05" },
  { category: "other", title: "Other", code: "06" },
];

export default function SkillsPage() {
  const visibleGroups = skillGroups
    .map((group) => ({
      ...group,
      entries: skills.filter((skill) => skill.category === group.category),
    }))
    .filter((group) => group.entries.length > 0);

  return (
    <main className="flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <article aria-labelledby="page-title" className="max-w-content mx-auto">
        <header className="border-border-subtle bg-surface border px-5 py-7 sm:px-8 sm:py-10">
          <p className="text-sand font-mono text-xs tracking-widest">LIBRARY / SKILLS</p>
          <h1
            id="page-title"
            className="font-pixel text-cream mt-4 text-4xl leading-tight sm:text-5xl"
          >
            Skill inventory
          </h1>
          <p className="text-cream max-w-reading mt-5 font-sans text-base leading-relaxed sm:text-lg">
            Technologies used across language, backend, frontend, database and development
            workflows.
          </p>
        </header>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {visibleGroups.map((group) => (
            <section
              key={group.category}
              aria-labelledby={`${group.category}-heading`}
              className="border-border-subtle bg-surface-raised border p-5 sm:p-7"
            >
              <p className="text-sand font-mono text-xs tracking-widest">{group.code} / CATEGORY</p>
              <h2 id={`${group.category}-heading`} className="font-pixel text-cream mt-3 text-2xl">
                {group.title}
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {group.entries.map((skill) => (
                  <li
                    key={skill.name}
                    className="border-border-subtle bg-surface-inset text-cream border px-4 py-3 font-mono text-sm"
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <nav aria-label="Related destinations" className="border-border-subtle mt-6 border-t pt-5">
          <p className="text-sand font-mono text-xs tracking-widest">RELATED DESTINATIONS</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            <li>
              <Link
                href="/projects"
                className="text-cream decoration-sand hover:text-sand font-sans text-sm font-medium underline underline-offset-4"
              >
                Projects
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
