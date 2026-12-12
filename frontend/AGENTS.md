<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## SWAPNIL.EXE Frontend Architecture

The product is a game-first hybrid pixel-art RPG portfolio with one unified
visual identity. There is no separate editorial recruiter theme or conventional
recruiter mode. Recruiter accessibility is a navigation and
information-architecture requirement.

Use Next.js App Router, React, TypeScript strict mode, Tailwind CSS v4, Phaser
4.2.1, Zustand, Framer Motion where appropriate, and Lucide React. Do not use
Phaser 3 or Phaser 3 API examples. Static typed data is the initial source for
portfolio content; FastAPI is optional and requires a concrete backend
requirement.

Phaser communicates interactions to React through a narrow, typed callback or
adapter. Reserve Zustand for genuinely shared transient UI state; do not use it
as a global event bus. The URL is the source of truth for active destinations
and browser history.

Keep all professional text in readable semantic React content outside the
Phaser canvas. The compact hub has Player's Home, Workshop, Library, and Guild
Hall; each opens a direct URL-backed React destination. Keep the Journal and
Resume accessible from persistent navigation without requiring gameplay.

Follow [the experience architecture](../docs/experience-architecture.md) for
route, component, and game-to-interface boundaries, and
[the design system](docs/design-system.md) for visual tokens and typography.
Keep root and frontend guidance aligned; the root `AGENTS.md` contains shared
engineering, testing, security, and quality requirements.
