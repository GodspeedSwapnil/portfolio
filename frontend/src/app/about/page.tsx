import type { Metadata } from "next";
import Link from "next/link";
import { education } from "@/data/education";
import { profile } from "@/data/profile";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description: "Profile, education and professional interests for Swapnil Mukherjee.",
  canonicalPath: "/about",
});

export default function AboutPage() {
  const currentEducation = education[0];

  return (
    <main className="flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <article aria-labelledby="page-title" className="max-w-content mx-auto">
        <header className="border-border-subtle bg-surface border px-5 py-7 sm:px-8 sm:py-10">
          <p className="text-sand font-mono text-xs tracking-widest">
            PLAYER&apos;S HOME / PROFILE
          </p>
          <h1
            id="page-title"
            className="font-pixel text-cream mt-4 text-4xl leading-tight sm:text-5xl"
          >
            {profile.name}
          </h1>
          {profile.professionalHeadline ? (
            <h2 className="text-moss mt-3 font-mono text-sm tracking-wide sm:text-base">
              {profile.professionalHeadline}
            </h2>
          ) : null}
          {profile.shortIntroduction ? (
            <p className="text-cream max-w-reading mt-6 font-sans text-base leading-relaxed sm:text-lg">
              {profile.shortIntroduction}
            </p>
          ) : null}
        </header>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {currentEducation ? (
            <section
              aria-labelledby="education-heading"
              className="border-border-subtle bg-surface-raised border p-5 sm:p-7"
            >
              <p className="text-sand font-mono text-xs tracking-widest">01 / EDUCATION</p>
              <h2 id="education-heading" className="font-pixel text-cream mt-3 text-2xl">
                Academic path
              </h2>
              <dl className="mt-5 grid gap-4">
                {currentEducation.institution ? (
                  <div>
                    <dt className="text-sand font-mono text-xs">INSTITUTION</dt>
                    <dd className="text-cream mt-1 font-sans">{currentEducation.institution}</dd>
                  </div>
                ) : null}
                {currentEducation.degree || currentEducation.fieldOfStudy ? (
                  <div>
                    <dt className="text-sand font-mono text-xs">PROGRAM</dt>
                    <dd className="text-cream mt-1 font-sans">
                      {[currentEducation.degree, currentEducation.fieldOfStudy]
                        .filter(Boolean)
                        .join(" in ")}
                    </dd>
                  </div>
                ) : null}
                {currentEducation.endDate ? (
                  <div>
                    <dt className="text-sand font-mono text-xs">EXPECTED COMPLETION</dt>
                    <dd className="text-cream mt-1 font-sans">{currentEducation.endDate}</dd>
                  </div>
                ) : null}
              </dl>
            </section>
          ) : null}

          {profile.interests && profile.interests.length > 0 ? (
            <section
              aria-labelledby="interests-heading"
              className="border-border-subtle bg-surface-raised border p-5 sm:p-7"
            >
              <p className="text-sand font-mono text-xs tracking-widest">02 / INTERESTS</p>
              <h2 id="interests-heading" className="font-pixel text-cream mt-3 text-2xl">
                Professional interests
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {profile.interests.map((interest) => (
                  <li
                    key={interest}
                    className="border-border-subtle bg-surface-inset text-cream border px-4 py-3 font-mono text-sm"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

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
                href="/projects"
                className="text-cream decoration-sand hover:text-sand font-sans text-sm font-medium underline underline-offset-4"
              >
                Projects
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
