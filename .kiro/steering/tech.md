# Steering — Tech

## Stack

- **HTML5 + CSS3 + vanilla JavaScript.** No frameworks, no bundler, no
  dependencies. The app must run from `file://` with zero install.
- **Persistence:** `localStorage`, single key `hauntlist-v1`, one JSON object.
- **No network requests.** No CDN fonts, no images, no analytics. Decoration
  is CSS + Unicode emoji only (no copyrighted assets).

## Conventions

- One state object; every mutation calls `save()` then `render()`.
- Event delegation on list containers via `data-action` / `data-id` — never
  attach listeners to elements that get re-rendered.
- Countdown updates only its own text nodes on the 1-second tick (never a
  full re-render, so typing in inputs is never interrupted).
- IDs: `prefix + Date.now().toString(36) + Math.random()` suffix.
- Dates stored as ISO `YYYY-MM-DD` strings; countdown math uses local
  midnight to avoid timezone surprises.
- All user text is inserted via `textContent` or an `escapeHtml()` helper —
  never `innerHTML` with raw user input (XSS safety even in a local app).
- Code style: plain functions, `const`/`let`, semicolons, 2-space indent,
  English identifiers, Indonesian party-name seed data is fine (the user is
  Indonesian; submission text stays English).

## What NOT to do

- Do not add a framework, a build step, or any npm dependency.
- Do not add backend calls, accounts, or tracking.
- Do not add images, webfonts, or audio files.
- Do not put `/.kiro` in `.gitignore` — Kiroween requires it in the repo.
