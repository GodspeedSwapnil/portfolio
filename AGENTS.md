# SWAPNIL.EXE - Agent Instructions

## 1. Project Overview

SWAPNIL.EXE is a game-first hybrid pixel-art RPG portfolio. It combines a
compact explorable hub with four locations (Player's Home, Workshop, Library,
and Guild Hall), dedicated React destination interfaces, and a persistent
Journal with direct Resume access.

The entire experience uses one cohesive RPG visual identity. Recruiter
accessibility is provided through navigation and information architecture, not
a separate theme or mode. Professional content must remain readable, directly
accessible, and independent of game progression.

The authoritative experience, routing, and component boundaries are documented
in [docs/experience-architecture.md](docs/experience-architecture.md). Follow
that document when implementation details are not defined here.

This is a real software engineering project, not a disposable prototype.

## 2. Technology Stack

### Frontend

- Next.js App Router
- React
- TypeScript (strict mode)
- Tailwind CSS v4
- Phaser 4.2.1
- Zustand
- Framer Motion where appropriate
- Lucide React

### Optional Backend

- Python
- FastAPI, only when a concrete backend requirement emerges
- Pydantic
- SQLAlchemy 2.x
- PostgreSQL
- Alembic

### Testing and Development Tools

- Vitest
- React Testing Library
- Playwright
- Pytest
- Git, GitHub, Prettier, ESLint, Ruff

Do not introduce additional dependencies without a clear technical reason.
Static typed data is the initial source for portfolio content; a backend is not
required solely to serve that content.

## 3. Architectural Principles

### Separation of Responsibilities

- Next.js App Router owns routing, page rendering, metadata, and the shared
  application shell.
- React owns destination interfaces, the Journal, navigation, dialogue, and
  accessible professional content.
- Phaser 4.2.1 owns world rendering, movement, collisions, camera behavior, and
  in-world interactions. It does not render professional text.
- Zustand stores genuinely shared transient UI state; it is not a global event
  bus.
- Static typed data owns initial profile, education, project, and skill content.
- FastAPI and persistent storage are optional and require a concrete feature
  that justifies them.

Never mix game-engine logic with React component logic. Never manipulate React
DOM elements directly from Phaser. Avoid unnecessary coupling between frontend
and backend.

### Phaser and React Integration

- Initialize Phaser through a client-only component.
- Prevent multiple active Phaser instances.
- Properly destroy the game instance during cleanup.
- Handle browser resizing.
- Communicate game interactions to React through a narrow, typed callback or
  adapter; do not use Zustand as a global event bus.
- Keep game scenes and systems independent and modular.
- Keep persistent Journal and Resume navigation outside the Phaser canvas.

## 4. State Management

Reserve Zustand for genuinely shared transient UI state, such as active
dialogue, interface overlays, or settings. Do not use Zustand as a global event
bus or to forward game interactions; use a narrow, typed callback or adapter
from Phaser to React.

- Keep local component state local when global state is unnecessary.
- Keep frame-by-frame movement and camera state inside Phaser.
- Keep static portfolio data in its typed data source.
- Use the URL as the source of truth for the active destination and browser
  history; do not duplicate route state in Zustand.
- Avoid duplicating state.

## 5. Code Quality Standards

- Use TypeScript strict mode.
- Avoid `any` unless absolutely necessary.
- Prefer explicit types and interfaces.
- Use meaningful variable and function names.
- Write small, reusable, maintainable functions.
- Follow SOLID principles where appropriate.
- Avoid unnecessary abstractions and deeply nested conditional logic.
- Handle errors explicitly.
- Never leave unexplained TODO comments.
- Remove dead code and unused dependencies.
- Do not suppress TypeScript or ESLint errors without justification.

Write code that another developer can understand.

## 6. Frontend Guidelines

- Follow Next.js App Router conventions.
- Prefer Server Components by default; use Client Components only when browser
  interaction is required.
- Load Phaser dynamically on the client.
- Use semantic HTML.
- Keep styling consistent with the unified RPG design system.
- Use responsive layouts, keyboard navigation, and reduced-motion support.
- Optimize images, sprites, and audio assets.
- Avoid unnecessary client-side rendering.
- Do not place the entire application inside one component.

## 7. Game Development Guidelines

### Phaser Version Requirements

- Use Phaser 4.2.1 and its APIs exclusively.
- Do not downgrade to Phaser 3 or use Phaser 3 API examples.
- Consult Phaser 4 documentation when uncertain.
- Enable pixel-appropriate rendering and set `roundPixels` explicitly where
  appropriate.
- Verify compatibility before introducing Phaser plugins.

### Game Architecture and Scope

Organize game code into scenes, entities, systems, events, configuration, and
utilities where the implementation warrants those boundaries.

The compact world hub should support keyboard movement, player animation,
collision detection, camera following, and interaction with the four portfolio
locations. Do not implement speculative quests, persistence, or other game
systems without a defined product requirement.

Maintain a consistent pixel-art scale, avoid blurry sprites, keep assets
organized, and avoid mixing incompatible art styles.

### Performance

- Avoid unnecessary object creation inside update loops.
- Avoid expensive calculations every frame.
- Clean up event listeners and game resources.
- Manage scene transitions correctly.
- Optimize rendering and asset loading.

## 8. Optional Backend Guidelines

Use FastAPI only when a concrete feature requires server-side behavior; it is
not required for the initial static portfolio. If a backend is introduced:

- Use APIRouter for route organization.
- Keep endpoints thin and put business logic in service modules.
- Use Pydantic schemas for input and output validation.
- Use dependency injection for shared resources.
- Implement centralized error handling.
- Use asynchronous operations only when beneficial.
- Store secrets in environment variables; never commit `.env` files or expose
  private credentials.
- Validate external input, protect against abuse, configure restrictive CORS,
  and avoid logging sensitive information.

Use SQLAlchemy 2.x conventions and Alembic for database migrations if
persistence is justified. Define explicit relationships and constraints, and
avoid raw SQL unless justified.

## 9. Testing Requirements

- Test important business logic and game systems independently where practical.
- Test API endpoints and form validation when those features exist.
- Test critical user interactions and frontend/backend integration when
  applicable.
- Run relevant tests after meaningful changes.
- Do not claim tests passed without actually running them.
- Avoid tests that merely duplicate implementation details.

## 10. Accessibility and User Experience

- Provide keyboard-accessible navigation and support mobile and touch
  interaction.
- Include clear instructions for gameplay.
- Keep the Journal and Resume directly accessible from persistent navigation
  without requiring gameplay.
- Provide direct routes to important professional information.
- Support reduced motion and provide audio controls where audio is used.
- Keep professional text in readable, semantic React content outside the Phaser
  canvas.
- Never make essential professional information dependent on game progression.

The game should enrich the portfolio experience without obstructing access to
its content.

## 11. SEO and Performance

- Use appropriate page metadata and meaningful page titles and descriptions.
- Keep professional content accessible outside the canvas and indexable.
- Give important destinations direct URLs that support sharing and browser
  history.
- Optimize images and static assets.
- Avoid unnecessary JavaScript.
- Handle loading and error states.
- Monitor Core Web Vitals.

## 12. Git and Development Workflow

- Use descriptive commit messages.
- Avoid committing generated files.
- Keep dependencies and lockfiles consistent.
- Never commit secrets.
- Avoid modifying unrelated files.
- Prefer small, focused changes.
- Explain breaking changes.
- Do not rewrite working modules without a reason.

Suggested commit conventions:

```text
feat: add player movement
fix: resolve collision detection
refactor: separate dialogue system
docs: update architecture documentation
test: add quest system tests
```

## 13. Copilot Execution Rules

Before implementing a task:

1. Inspect the project structure and relevant documentation.
2. Identify affected files and architectural implications.
3. Explain the proposed implementation.

During implementation:

- Work on one clearly defined feature at a time.
- Follow existing architectural conventions.
- Do not invent unnecessary abstractions.
- Do not silently change established APIs.
- Do not install dependencies without justification.
- Preserve existing functionality.

After implementation:

1. Summarize changed files and important decisions.
2. Run relevant checks and tests.
3. Report failures and remaining limitations.

Do not claim functionality exists unless it has been implemented and verified.

## 14. Project Philosophy

Prioritize correctness, maintainability, security, accessibility, performance,
and user experience. Do not sacrifice engineering quality for visual effects.
Do not overengineer simple features. Build incrementally, verify continuously,
and keep the application production-minded.
