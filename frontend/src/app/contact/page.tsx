import type { Metadata } from "next";
import Link from "next/link";
import { contact } from "@/data/contact";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description: "Contact Swapnil Mukherjee.",
  canonicalPath: "/contact",
});

export default function ContactPage() {
  return (
    <main className="flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <article aria-labelledby="page-title" className="max-w-content mx-auto">
        <header className="border-border-subtle bg-surface border px-5 py-7 sm:px-8 sm:py-10">
          <p className="text-sand font-mono text-xs tracking-widest">GUILD HALL / CONTACT</p>
          <h1
            id="page-title"
            className="font-pixel text-cream mt-4 text-4xl leading-tight sm:text-5xl"
          >
            Contact
          </h1>
        </header>

        <section
          aria-labelledby="contact-methods-heading"
          className="border-border-subtle bg-surface-raised mt-6 border p-5 sm:p-8"
        >
          <p className="text-sand font-mono text-xs tracking-widest">01 / CONTACT METHODS</p>
          <h2 id="contact-methods-heading" className="font-pixel text-cream mt-3 text-2xl">
            Contact details
          </h2>
          {contact.methods.length > 0 ? (
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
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
                      className="border-border-subtle bg-surface-inset text-cream hover:border-moss hover:text-sand flex min-h-14 flex-col justify-center border px-4 py-3 transition-colors"
                    >
                      <span className="text-sand font-mono text-xs tracking-wide">
                        {method.label}
                      </span>
                      <span className="mt-1 font-sans text-sm break-all sm:text-base">
                        {displayValue}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-cream mt-5 font-sans">
              Professional contact details are available upon request.
            </p>
          )}
        </section>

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
                href="/resume"
                className="text-cream decoration-sand hover:text-sand font-sans text-sm font-medium underline underline-offset-4"
              >
                Resume
              </Link>
            </li>
          </ul>
        </nav>
      </article>
    </main>
  );
}
