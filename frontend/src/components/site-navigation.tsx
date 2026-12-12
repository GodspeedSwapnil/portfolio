"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationItems = [
  { href: "/", label: "Explore" },
  { href: "/journal", label: "Journal" },
  { href: "/resume", label: "Resume" },
] as const;

export function SiteNavigation() {
  const pathname = usePathname();

  return (
    <header className="border-border-subtle bg-background border-b">
      <div className="max-w-content mx-auto flex w-full flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-pixel text-cream w-fit text-xl focus-visible:outline-offset-4 sm:text-2xl"
        >
          SWAPNIL.EXE
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="flex flex-wrap gap-2">
            {navigationItems.map(({ href, label }) => {
              const isActive =
                href === "/"
                  ? pathname === href
                  : pathname === href || pathname.startsWith(`${href}/`);

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center border px-4 py-2 font-sans text-sm font-medium transition-colors ${
                      isActive
                        ? "border-moss bg-surface-raised text-cream"
                        : "border-border-subtle bg-surface text-cream hover:border-moss hover:bg-surface-raised hover:text-sand"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
