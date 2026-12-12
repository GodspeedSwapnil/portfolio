import Link from "next/link";

type PlaceholderLink = {
  href: string;
  label: string;
};

type RoutePlaceholderProps = {
  eyebrow: string;
  title: string;
  description: string;
  links?: readonly PlaceholderLink[];
};

export function RoutePlaceholder({ eyebrow, title, description, links }: RoutePlaceholderProps) {
  return (
    <main className="flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
      <section
        aria-labelledby="page-title"
        className="max-w-reading border-border-subtle bg-surface mx-auto border px-5 py-7 sm:px-8 sm:py-10"
      >
        <p className="text-cream font-mono text-xs tracking-widest">{eyebrow}</p>
        <h1
          id="page-title"
          className="font-pixel text-cream mt-4 text-4xl leading-tight sm:text-5xl"
        >
          {title}
        </h1>
        <p className="text-cream mt-5 font-sans text-base leading-relaxed sm:text-lg">
          {description}
        </p>

        {links && links.length > 0 ? (
          <div className="border-border-subtle mt-8 border-t pt-5">
            <h2 className="text-cream font-mono text-xs tracking-widest">DESTINATIONS</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-cream decoration-border hover:text-sand hover:decoration-sand font-sans text-sm font-medium underline underline-offset-4 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>
    </main>
  );
}
