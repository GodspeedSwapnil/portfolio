# SWAPNIL.EXE Hybrid Experience Architecture

## 1. Product experience

SWAPNIL.EXE is a game-first hybrid pixel-art RPG portfolio. The compact,
explorable world is the primary entry point, while professional information is
presented in dedicated React destinations using the same RPG palette, typography,
panels, and interaction language.

The experience has three connected parts:

1. **World hub:** a small explorable space with four buildings that act as
   memorable entrances to portfolio destinations.
2. **Destination interfaces:** route-backed React pages for About, Projects,
   Skills, and Contact. Entering a building opens its corresponding interface;
   the destination is not a second Phaser level.
3. **Journal:** a persistent, directly accessible index of professional
   information. It and Resume access are available without exploration,
   gameplay, or waiting for Phaser to load.

Professional information remains readable semantic HTML. Phaser renders the
world and handles in-world interactions; it does not render portfolio text.

## 2. Navigation and world map

The hub contains four compact locations:

| Location      | Portfolio destination          | Route       |
| ------------- | ------------------------------ | ----------- |
| Player's Home | About and education            | `/about`    |
| Workshop      | Projects and technical work    | `/projects` |
| Library       | Skills and technologies        | `/skills`   |
| Guild Hall    | Contact and professional links | `/contact`  |

Buildings provide an optional, in-world way to discover the destinations. Each
location also has a direct link from the Journal and the persistent application
navigation. No professional section depends on finding or entering a building.

The persistent application navigation exposes:

- **Explore** — return to `/`.
- **Journal** — open `/journal` from any route.
- **Resume** — open `/resume` from any route.

These are ordinary route links, not controls rendered inside the Phaser canvas.
The Journal route is included as the canonical address for the persistent
professional index; it complements the route proposal below rather than
replacing any destination.

## 3. User flows

### Explore from the hub

1. The visitor arrives at `/` and sees the application shell and persistent
   navigation immediately.
2. The world hub loads independently inside its game container.
3. The visitor approaches a building and uses Enter or E to interact.
4. React navigates to the building's destination route and renders its
   accessible interface.
5. The visitor can return to Explore, open the Journal, or open Resume at any
   time.

### Navigate directly

1. The visitor enters or follows a direct URL such as `/projects`.
2. Next.js renders that destination without requiring a previous visit to the
   hub.
3. The persistent shell provides links to Explore, Journal, and Resume.

### Use the Journal

1. The visitor selects Journal from any route or opens `/journal` directly.
2. The Journal presents direct links to About, Projects, Skills, Contact, and
   Resume.
3. Selecting a project opens `/projects/[slug]`; the other links open their
   respective destination routes.

### Open Resume or Contact

Resume is always one action away from the persistent navigation and has its own
`/resume` URL. Contact is reachable from the Journal, Guild Hall, and its
`/contact` URL. Neither flow requires Phaser initialization or game progress.

## 4. Route structure

| Route              | Destination                                | Entry points                               |
| ------------------ | ------------------------------------------ | ------------------------------------------ |
| `/`                | World hub                                  | Explore navigation                         |
| `/about`           | Player's Home: profile and education       | Hub, Journal, direct URL                   |
| `/projects`        | Workshop: projects and technical work      | Hub, Journal, direct URL                   |
| `/projects/[slug]` | A project detail page                      | Project list, Journal, direct URL          |
| `/skills`          | Library: skills and technologies           | Hub, Journal, direct URL                   |
| `/contact`         | Guild Hall: contact and professional links | Hub, Journal, direct URL                   |
| `/journal`         | Professional information index             | Persistent navigation, direct URL          |
| `/resume`          | Resume access                              | Persistent navigation, Journal, direct URL |

The first seven destination routes in the proposal are preserved; `/journal` is
added to give the always-available Journal a stable URL and normal browser
history behavior. Every destination supports direct URL entry, reload, browser
Back/Forward, and navigation to other destinations. Route state is owned by the
URL and Next.js rather than duplicated in the game store.

## 5. Technology responsibilities

| Technology         | Responsibility                                                                                                                                              |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Next.js App Router | Routing, server and page rendering, metadata, route-level loading/not-found behavior, and the application shell                                             |
| React              | Journal, destination interfaces, persistent menus, dialogue interfaces, and accessible content                                                              |
| Phaser 4.2.1       | World rendering, player movement, collisions, camera behavior, and in-world building interactions                                                           |
| Zustand            | Genuinely shared transient UI state, such as dialogue or interface overlays; not a global event bus                                                         |
| Static typed data  | Initial profile, projects, skills, and education content                                                                                                    |
| FastAPI            | Not required for the initial portfolio; introduce only for a concrete backend feature that cannot be handled statically or with a suitable external service |

Next.js and React own the document and interface. Phaser must not manipulate
React DOM nodes or own professional content. Phaser communicates interactions
to React through a narrow, typed callback or adapter; React can then navigate
to a route or update an interface state.

Initial portfolio content is static, typed data that can be rendered by
Next.js. A backend is not justified solely to store content that changes
infrequently. A contact submission service, content management, or another
specific requirement can be evaluated separately if it becomes necessary.

## 6. Component architecture

This section defines responsibilities and boundaries; it does not prescribe
creating these components in this task.

### Persistent application shell

- Wrap all routes in a consistent visual frame and shared RPG design system.
- Render persistent Explore, Journal, and Resume navigation on every route.
- Keep the navigation available while the world is loading or unavailable.
- Provide page landmarks and a clear destination heading.

### World hub

- Own the `/` route composition and the compact hub experience.
- Present the Phaser container alongside or within the shell without making it
  the owner of site navigation or portfolio content.
- Provide an accessible fallback or direct destination links if the game cannot
  start.

### Phaser game container

- Initialize Phaser 4.2.1 only in the browser, with a single active instance.
- Own canvas mounting, resize behavior, and complete cleanup on unmount.
- Configure pixel-appropriate rendering and rounded pixel positions where
  appropriate.
- Communicate game interactions to React through a narrow, typed callback or
  adapter; never manipulate React DOM directly.
- Keep the persistent Journal and Resume links outside the container.

### Building interaction system

- Detect proximity and interaction input for the four building identifiers.
- Map a building identifier to a typed destination route.
- Call a narrow, typed adapter with the location identifier; React handles
  navigation through the router.
- Keep game-world interaction rules separate from destination content.

### Destination interfaces

- Render About, Projects, Skills, and Contact as route-backed React interfaces.
- Read content from typed static data and semantic HTML.
- Keep headings, body text, links, forms, and other controls accessible and
  readable within the shared RPG visual identity.

### Journal

- Provide a persistent, route-backed index of all professional sections.
- Link directly to each destination and project detail.
- Remain useful with JavaScript or Phaser unavailable, subject to normal
  Next.js route rendering.

### Project detail pages

- Resolve a project slug against typed project data.
- Render project context, technical details, and links as semantic HTML.
- Return a not-found response for unknown slugs rather than fabricating content.

### Resume and Contact interfaces

- Resume provides immediate access to professional history and, when a resume
  document is supplied, a direct download or print-friendly representation.
- Contact presents professional contact methods as accessible links or
  controls. A submission API is out of scope until a concrete requirement
  justifies a backend.

### Zustand state

- Store only genuinely shared transient UI state, such as active dialogue or an
  interface overlay.
- Do not use Zustand as a global event bus or to forward Phaser interactions.
- Communicate game interactions directly to React through a narrow, typed
  callback or adapter.
- Keep the current destination in the URL, not a second store value.
- Avoid duplicating static profile/project data or Phaser's internal movement
  state in a global store.

## 7. State-management boundaries

Use the URL as the source of truth for the active destination, project slug,
browser history, refresh, and sharing. Typed static data is the source of truth
for profile, education, project, and skill content.

Phaser owns frame-by-frame world state such as position, collision results, and
camera movement. Keep those values inside the game. Use a narrow, typed callback
or adapter to send meaningful interactions to React. Reserve Zustand for
genuinely shared transient UI state; never use it as an event bus or for
per-frame player coordinates.

Keep local UI state local where possible. Do not mirror router state, static
content, or Phaser internals into Zustand without a concrete cross-boundary
consumer.

## 8. Desktop and mobile interaction model

### Desktop

- Move with **WASD** or the **arrow keys**.
- Interact with a nearby building using **Enter** or **E**.
- Show a clear, non-color-only interaction prompt.
- Keep Explore, Journal, and Resume as standard keyboard-accessible navigation
  outside the canvas.
- Provide keyboard navigation to all destinations independently of Phaser.

### Mobile and touch

- Provide on-screen directional controls and a clearly labeled interaction
  control when the world is available.
- Keep touch targets comfortably sized, separated, and usable without precision
  gestures.
- Keep persistent navigation visible and usable without covering essential
  game content.
- Ensure all destination and Journal links remain available if touch gameplay
  is unavailable or disabled.

### Browser history and loading

Use Next.js navigation for building entry and destination links so browser
Back and Forward behave normally. Back from a destination returns to the
previous route; it must not require a separate Phaser scene transition.

Load the world independently of the persistent shell and Journal. A slow,
failed, or unsupported game load must not block professional information,
Resume, or direct destination URLs.

## 9. Accessibility and performance requirements

- Use semantic headings, landmarks, links, buttons, and form labels in React.
- Maintain visible keyboard focus and a logical focus order. Do not require
  keyboard users to focus or operate the Phaser canvas to reach portfolio
  content.
- Keep all important professional text out of the canvas and available through
  direct routes and the Journal.
- Respect reduced-motion preferences and avoid flashing or unnecessary motion.
- Provide text prompts and clear state cues; do not rely on color or sound alone.
- Give meaningful image content alternative text and keep decorative art
  ignorable by assistive technology.
- Ensure game controls are operable by keyboard and touch, with equivalent
  direct links to every destination.
- Keep content widths and line heights readable on small and large screens.
- Dynamically load Phaser on the client and load world-only assets with the
  world. Do not delay the shell, Journal, or Resume while loading game assets.
- Prevent duplicate game instances, release listeners and resources on cleanup,
  handle resize, and avoid unnecessary work in the update loop.
- Verify route loading, keyboard flows, touch flows, browser history, reduced
  motion, contrast, and game failure/loading states.

## 10. Implementation roadmap

1. **Content and route foundation:** define typed static profile, project,
   education, and skill data; create route-backed destinations and the shared
   application shell.
2. **Always-available professional access:** implement the Journal and Resume
   routes and persistent navigation before making access depend on any game
   work.
3. **Compact world hub:** add the client-only Phaser container, compact hub,
   movement, collisions, camera, and the four typed building interactions.
4. **Responsive controls and integration:** connect touch controls and
   game-to-React callbacks while preserving standard route navigation and
   browser history.
5. **Accessibility, performance, and quality:** test direct entry, keyboard and
   touch operation, reduced motion, loading failures, cleanup, and responsive
   behavior; optimize only measured bottlenecks.

## 11. Architectural decisions and trade-offs

### Keep the hub compact

A compact hub makes the game identity memorable without making visitors traverse
a large map to reach professional information. It limits art and gameplay
scope, reduces loading cost, and keeps each building's purpose discoverable.
The trade-off is less free-form exploration, accepted in favor of faster,
clearer access.

### Open React destinations from buildings

Building entry routes to a dedicated React interface rather than a separate
simulated Phaser level for every portfolio section. This keeps the world as a
coherent hub and uses each technology where it is strongest. The trade-off is
that entering a building changes from canvas interaction to a document
interface; shared palette, type, panels, and navigation maintain continuity.

### Keep professional content in semantic HTML

Semantic HTML supports selection, search, assistive technology, responsive
reading, and direct linking better than text drawn into a canvas. Phaser remains
responsible for world visuals and interactions, not for rendering the resume,
project descriptions, or journal text.

### Give every destination a direct URL

Direct routes support sharing, search indexing, refresh, browser history, and
entry without gameplay. The hub is an optional discovery path rather than a
gate. The Journal also has a stable route so its persistent entry point remains
useful and history-aware.

### Keep the Journal available without gameplay

The Journal is a persistent React destination, independent of world loading and
player progress. This preserves immediate access for visitors who prefer direct
information and provides a fallback when a device cannot run the game. It
requires the common shell to remain usable even when Phaser fails.

### Use static data initially

Typed local data is simpler to validate, render, and deploy for an initially
small portfolio that does not require frequent content publishing or
persistence. The trade-off is that content updates require a code change. Add
FastAPI only when a specific need, such as a contact submission workflow,
requires server-side behavior.

## Documentation alignment

The world hub and every destination use one unified RPG visual identity.
Persistent navigation, the Journal, Resume access, and direct routes provide
immediate professional access without requiring exploration or gameplay.
Recruiter accessibility is a navigation and information-architecture concern,
not a separate visual theme or mode.
