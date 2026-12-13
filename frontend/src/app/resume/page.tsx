import type { Metadata } from "next";
import { existsSync } from "node:fs";
import Link from "next/link";
import { join } from "node:path";
import { resume } from "@/data/resume";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Resume",
  description: "View or download Swapnil Mukherjee's resume.",
  canonicalPath: "/resume",
});

export default function ResumePage() {
  const resumeAvailable =
    resume.documentPath !== undefined &&
    existsSync(join(process.cwd(), "public", resume.documentPath.slice(1)));

  return (
    <main className="flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <article aria-labelledby="page-title" className="max-w-content mx-auto">
        <header className="border-border-subtle bg-surface border px-5 py-7 sm:px-8 sm:py-10">
          <p className="text-sand font-mono text-xs tracking-widest">RECORDS ROOM / RESUME</p>
          <h1
            id="page-title"
            className="font-pixel text-cream mt-4 text-4xl leading-tight sm:text-5xl"
          >
            Resume
          </h1>
          <p className="text-cream max-w-reading mt-5 font-sans text-base leading-relaxed sm:text-lg">
            {resumeAvailable
              ? "Open the resume document in your browser or download a copy."
              : "The resume PDF is unavailable while a sanitized copy is prepared."}
          </p>
        </header>

        <section
          aria-labelledby="resume-document-heading"
          className="border-border-subtle bg-surface-raised mt-6 border p-5 sm:p-8"
        >
          <p className="text-sand font-mono text-xs tracking-widest">01 / DOCUMENT ACCESS</p>
          <h2 id="resume-document-heading" className="font-pixel text-cream mt-3 text-2xl">
            Resume document
          </h2>
          {resumeAvailable && resume.documentPath ? (
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={resume.documentPath}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open resume PDF in a new tab"
                className="bg-interactive text-interactive-foreground hover:bg-interactive-hover hover:text-interactive-hover-foreground border-moss inline-flex min-h-11 items-center border px-4 py-2 font-mono text-xs font-medium tracking-wide transition-colors"
              >
                View resume PDF
              </a>
              <a
                href={resume.documentPath}
                download
                className="border-border text-cream hover:bg-surface-inset inline-flex min-h-11 items-center border px-4 py-2 font-mono text-xs font-medium tracking-wide transition-colors"
              >
                Download resume PDF
              </a>
            </div>
          ) : (
            <p className="text-cream mt-5 font-sans leading-relaxed">
              A sanitized resume document is not currently available.
            </p>
          )}
        </section>

        <nav aria-label="Related destinations" className="border-border-subtle mt-6 border-t pt-5">
          <p className="text-sand font-mono text-xs tracking-widest">RELATED DESTINATIONS</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            <li>
              <Link
                href="/journal"
                className="text-cream decoration-sand hover:text-sand font-sans text-sm font-medium underline underline-offset-4"
              >
                Journal
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-cream decoration-sand hover:text-sand font-sans text-sm font-medium underline underline-offset-4"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </article>
    </main>
  );
}
