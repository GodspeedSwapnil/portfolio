# SWAPNIL.EXE

### A game-first hybrid pixel-art RPG portfolio.

Visitors can explore a compact RPG hub with four locations, then open
route-backed React interfaces for professional information. A persistent
Journal and direct Resume access make that information available without
requiring gameplay.

The entire experience shares one RPG visual identity; accessibility comes from
clear navigation, direct URLs, and readable semantic content, not a separate
recruiter theme or mode.

> Explore the hub. Open the Journal. Discover the work.

---

## Project Status

🚧 Under active development.

The project is being developed incrementally. Implementation begins with the
shared application shell and direct routes, followed by the Phaser hub and its
building interactions.

---

## Concept

SWAPNIL.EXE is designed around a compact, explorable 2D pixel-art world and
dedicated React-powered destination interfaces.

The four hub locations lead to:

- Player's Home — About and education.
- Workshop — Projects and technical work.
- Library — Skills and technologies.
- Guild Hall — Contact and professional links.

The persistent Journal links directly to professional information, and Resume
access remains available from every route. Phaser is used for world rendering
and in-world interactions; professional text is presented as readable semantic
React content outside the canvas.

---

## Technology Stack

### Frontend

- Next.js App Router
- React
- TypeScript (strict mode)
- Tailwind CSS v4
- Phaser 4.2.1
- Zustand
- Framer Motion (where appropriate)
- Lucide React

### Optional Backend

- Python
- FastAPI
- PostgreSQL
- SQLAlchemy
- Alembic
- Pydantic

FastAPI and persistence are not required for the initial static portfolio.
Introduce a backend only when a concrete feature requires server-side behavior.

### Testing and Tooling

- Vitest
- Playwright
- Pytest
- GitHub Actions

---

## Architecture

The application separates route-backed React content from the Phaser world.

- Next.js App Router owns routes, page rendering, metadata, and the shared
  application shell.
- React renders the Journal, navigation, dialogue interfaces, and professional
  destination content.
- Phaser 4.2.1 handles world rendering, movement, collisions, camera behavior,
  and in-world building interactions.
- Phaser communicates interactions to React through a narrow, typed callback
  or adapter.
- Zustand is reserved for genuinely shared transient UI state; it is not a
  global event bus.
- The URL is the source of truth for active destinations and browser history.
- Typed static data provides initial profile, education, project, and skill
  content.
- FastAPI is optional and requires a concrete backend feature.

See [the experience architecture](docs/experience-architecture.md) for the
authoritative route and component plan, [the system architecture](docs/architecture.md)
for a concise technology overview, and [the design system](frontend/docs/design-system.md)
for the unified RPG visual tokens.

---

## Project Structure

```text
swapnil-exe/
├── frontend/
├── backend/
├── docs/
├── .github/
├── AGENTS.md
├── README.md
└── .gitignore
```

---

## Development Roadmap

- [ ] Repository and development environment setup
- [ ] Shared application shell, direct routes, and persistent Journal/Resume
- [ ] Next.js and Phaser 4.2.1 hub integration
- [ ] Player movement and animation
- [ ] Tilemap and collision systems
- [ ] Four building interactions and React destinations
- [ ] Project case studies
- [ ] Interactive terminal
- [ ] Mobile support and accessibility
- [ ] Testing and optimization
- [ ] Production deployment

---

## Running Locally

Development instructions will be added as the frontend and backend
environments are initialized.

---

## Developer

**Swapnil Mukherjee**

B.Tech Computer Science Engineering

Interested in backend development, software engineering, distributed systems
and applied AI.

---

## License

All rights reserved unless otherwise specified.
