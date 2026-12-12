# SWAPNIL.EXE - System Architecture

## Overview

SWAPNIL.EXE is a game-first hybrid pixel-art RPG portfolio with one unified
visual identity. A compact explorable hub leads to dedicated React destination
interfaces. The persistent Journal and direct Resume access keep professional
information available without gameplay.

See the [experience architecture](experience-architecture.md) for the
authoritative route structure, navigation flows, component responsibilities,
state boundaries, interaction model, and implementation roadmap. This document
summarizes the technology boundaries.

## Architectural Layers

### Application

Next.js App Router owns routing, page rendering, metadata, loading and
not-found behavior, and the shared application shell. Every important
professional destination has a direct URL.

### Interface

React renders the persistent navigation, Journal, dialogue interfaces, and
professional destination content as semantic HTML. The shared RPG design
system applies across all routes; there is no separate conventional recruiter
theme or mode.

### Game

Phaser 4.2.1 owns the compact world hub, player movement, sprite rendering,
collisions, camera behavior, and in-world building interactions. It does not
render professional text or manipulate React DOM elements.

### Shared Runtime State

Zustand is reserved for genuinely shared transient UI state; it is not a global
event bus. Phaser communicates interactions to React through a narrow, typed
callback or adapter. The URL owns active destinations and browser history.
Static typed data owns initial profile, education, project, and skill content.

### Optional Backend

FastAPI and persistent storage are not required for the initial static
portfolio. Introduce them only when a concrete feature requires server-side
behavior or persistence.

## Communication and Deployment

Phaser reports interactions through a narrow, typed callback or adapter. React
handles the corresponding interface or route transition. Keep game state and
React state separated, and avoid sending per-frame values through shared state.

The initial application can be deployed as a Next.js frontend. A separately
deployed FastAPI service and database are future options only if justified by a
specific requirement.

## Principles

- Separation of concerns and minimal coupling.
- Type safety and explicit data contracts.
- Incremental development and testability.
- Direct, keyboard-accessible routes to professional information.
- Readable semantic content outside the game canvas.
- Performance and reduced-motion accessibility.
