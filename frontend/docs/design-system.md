# SWAPNIL.EXE Design System

SWAPNIL.EXE uses one cohesive pixel-art RPG visual identity. The explorable
world is the primary experience; professional journal entries, project details,
resume, and contact information use the same palette, typography, and panel
language. Accessibility is provided through clear navigation and readable
information, not through a separate visual theme.

## Color palette and semantic tokens

| Token            | Value     | Role                                        |
| ---------------- | --------- | ------------------------------------------- |
| `--color-night`  | `#20251F` | Primary background and inset surfaces       |
| `--color-sand`   | `#C9B991` | Secondary text, borders, and hover emphasis |
| `--color-moss`   | `#82916B` | Primary accent and interactive controls     |
| `--color-cream`  | `#E8E1CF` | Primary text and active-state text          |
| `--color-umber`  | `#665B49` | Main panel surface                          |
| `--color-forest` | `#3B4438` | Raised or nested panel surface              |

Use semantic tokens in components rather than palette values directly:

| Semantic token                                                        | Default role                        |
| --------------------------------------------------------------------- | ----------------------------------- |
| `--background-color`                                                  | Night page and game background      |
| `--surface-color`                                                     | Umber panel surface                 |
| `--surface-raised-color`                                              | Forest raised or nested surface     |
| `--surface-inset-color`                                               | Night inset surface                 |
| `--text-color`                                                        | Cream primary text                  |
| `--text-muted-color`                                                  | Sand secondary text                 |
| `--border-color`                                                      | Sand structural border              |
| `--border-subtle-color`                                               | Forest low-emphasis border          |
| `--accent-color`                                                      | Moss accent                         |
| `--interactive-background` / `--interactive-foreground`               | Moss control with Night text        |
| `--interactive-hover-background` / `--interactive-hover-foreground`   | Sand hover state with Night text    |
| `--interactive-active-background` / `--interactive-active-foreground` | Forest active state with Cream text |
| `--focus-color`                                                       | Sand keyboard focus outline         |

The palette and semantic tokens are defined in `src/app/globals.css`. Tailwind
CSS v4 utilities are exposed through its existing `@theme inline` block. Use
these named utilities and custom properties instead of introducing arbitrary
color values.

## Typography hierarchy

| Typeface      | Token                           | Use                                                                      |
| ------------- | ------------------------------- | ------------------------------------------------------------------------ |
| Pixelify Sans | `--font-heading` / `font-pixel` | Headings, game menus, dialogue, and selected interface labels            |
| IBM Plex Sans | `--font-body` / `font-sans`     | Body text, descriptions, project details, and readable interface content |
| IBM Plex Mono | `--font-code` / `font-mono`     | Code, terminal output, and technical metadata                            |

The three fonts are loaded with `next/font/google` and exposed as CSS variables.
System fallbacks are provided in each font stack. Keep long passages in IBM
Plex Sans rather than Pixelify Sans. Use clear heading levels, readable line
lengths, and a body line-height of at least `1.5`.

## Spacing and layout

Use the shared rem-based rhythm scale:

| Token        | Value     |
| ------------ | --------- |
| `--space-1`  | `0.25rem` |
| `--space-2`  | `0.5rem`  |
| `--space-3`  | `0.75rem` |
| `--space-4`  | `1rem`    |
| `--space-6`  | `1.5rem`  |
| `--space-8`  | `2rem`    |
| `--space-12` | `3rem`    |
| `--space-16` | `4rem`    |
| `--space-24` | `6rem`    |
| `--space-32` | `8rem`    |

The scale is available through CSS variables and Tailwind spacing utilities.
Constrain long-form content to `--width-reading` / `max-w-reading` (`42rem`)
and the overall experience to `--width-content` / `max-w-content` (`76rem`).
Use these widths to keep reading comfortable while giving the game world room
to breathe.

## Pixel-art rendering rules

- Choose a consistent source pixel or tile scale for each asset set. A
  16-logical-pixel tile is a starting point only when the selected art supports
  it.
- Scale sprites and tiles by integer multiples and avoid subpixel placement
  where it would blur pixel edges.
- Apply pixelated rendering only to pixel-art assets or the game canvas; never
  apply it globally to photographs or other interface imagery.
- Keep art proportions, palette, and animation timing consistent across the
  world and interface.

## UI panels and borders

- Build panels from the shared Night, Umber, and Forest surfaces, with Cream
  text and Sand or Forest borders.
- Prefer crisp `1px` borders, outlined groupings, and layered surfaces over
  heavy shadows.
- Use square corners or small, consistent rounding. Avoid decorative pills and
  unnecessary chrome.
- Keep dialogue boxes, HUD elements, journal entries, and project panels within
  the same RPG framing and color language.
- Use Moss for primary interactive emphasis, Sand for hover and focus cues, and
  pair color changes with another state cue where needed.

## Responsive design

Follow Tailwind CSS v4's default mobile-first breakpoints:

| Name  | Minimum width |
| ----- | ------------- |
| `sm`  | `40rem`       |
| `md`  | `48rem`       |
| `lg`  | `64rem`       |
| `xl`  | `80rem`       |
| `2xl` | `96rem`       |

Start with a single-column reading and interaction flow. Add columns, denser
HUD groupings, and larger world framing only when the viewport supports them.
Keep controls comfortably tappable and avoid horizontal scrolling for
professional information.

## Animation principles

- Use motion to explain state, navigation, or a deliberate in-game action.
- Keep transitions short and predictable; reserve expressive animation for
  purposeful game feedback.
- Avoid decorative loops, flashing, and unnecessary parallax.
- Honor `prefers-reduced-motion`; global styles disable smooth scrolling and
  minimize CSS animation and transition duration when requested.

## Accessibility and readable professional content

- Use semantic HTML, a logical heading hierarchy, keyboard-operable controls,
  and visible `:focus-visible` indicators.
- Verify text and control contrast against each actual surface. Do not assume
  every palette pairing is suitable for small text.
- Do not communicate state through color alone; combine color with text, shape,
  or another clear visual cue.
- Respect reduced-motion preferences, prevent flashing content, and provide
  meaningful alternative text for informative images.
- Keep professional information accessible without requiring game progression.
  Recruiter-friendly access is a navigation and information-architecture
  concern, not a separate theme.
- Professional journal entries, project descriptions, resume details, and
  contact content retain the RPG palette, borders, and panel framing. Keep their
  paragraphs and controls in IBM Plex Sans, constrain reading width, and use
  Pixelify Sans for headings or short labels rather than long-form text.
