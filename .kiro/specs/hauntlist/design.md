# Design — HauntList (Kiroween 2026, Costume Contest)

## Overview

HauntList is a dependency-free single-page app: one `index.html`, one
`styles.css`, one `app.js`. No framework, no build step, no backend, no
network. State lives in `localStorage` (`hauntlist-v1`). The design is
deliberately boring-in-a-good-way: plain functions, one state object, one
render pass per change.

## Architecture

```
index.html  — semantic layout, sections, templates via JS string building
styles.css  — dark Halloween theme, CSS animations, responsive breakpoints
app.js      — state + persistence + rendering + event handling (no modules,
              plain script so file:// works everywhere)
```

### State shape (single object, JSON in localStorage)

```js
{
  version: 1,
  partyName: "Malam Hantu di Rumah Yusuf",   // editable text
  partyDate: "2027-10-31",                  // ISO date string
  guests: [
    { id: "g_...", name: "Maya", costume: "Vampire", rsvp: "going" }
  ],
  tasks: [
    { id: "t_...", text: "Beli labu", done: false }
  ],
  lastCostumeIdea: "Ghost Pirate" | null
}
```

- IDs are `prefix + Date.now().toString(36) + random suffix` — unique enough
  for a local list; no UUID library needed.
- RSVP values: `going` | `maybe` | `cant`.
- All mutations go through `save()` then `render()` — never render stale
  state, never persist un-rendered state.

### Rendering

- One `render()` function re-renders guests, tasks, countdown labels and
  counts from state. Event handling uses delegation on list containers
  (`data-action` / `data-id` attributes) so re-rendering never orphans
  listeners.
- Countdown is the only piece updated on a timer (`setInterval`, 1s) and it
  updates only the countdown text nodes, not the whole page (avoids stealing
  focus from inputs while typing).
- Costume randomizer picks `COSTUMES[Math.floor(Math.random() *
  COSTUMES.length)]`. A repeat of the immediately-previous idea is re-rolled
  once for a better demo feel.

### Countdown math

- Party countdown: `diff = partyDateMidnightLocal - now`. Days =
  `floor(diff / 86400000)`, remainder split into hours/minutes/seconds.
  If `diff <= 0` and the date is today → "🎃 PARTY TIME!"; if past →
  "That party already happened — pick a new date!".
- Days-until-Halloween chip: next 31 October strictly after today
  (if today is 31 Oct, it is 0 days — "today!").

### Styling

- Palette: background `#0d0418` → `#1a0b2e` gradient; panels `#221040`;
  primary orange `#ff7518`; purple `#a855f7`; ghostly green `#7CFC9A`
  sparingly for "going" states; danger `#ff4d6d`.
- Typography: system stack only (`"Trebuchet MS", "Segoe UI", system-ui,
  sans-serif`) — no webfonts, so file:// works offline.
- Decoration: Unicode emoji (🎃 👻 🦇 🕷️ 🍬) + pure-CSS floating-ghost
  animation (`@keyframes float`) and a pumpkin-glow header. No images.
- Responsive: single column below 720px; grids collapse; inputs full-width.
- Accessibility: real `<button>`s, `<label>`s for inputs, `aria-live="polite"`
  on the randomizer result and the countdown, visible focus outlines.

### Persistence & failure modes

- `load()`: `JSON.parse(localStorage.getItem(KEY))` inside try/catch;
  validate shape (object with arrays); on any failure, seed demo data.
- `save()`: `localStorage.setItem(KEY, JSON.stringify(state))` inside
  try/catch (private-mode quota errors degrade to in-memory only).
- Seed data (first run): party "Malam Hantu di Rumah Yusuf", date next
  Halloween; guests Maya (Vampire, going), Budi (Ghost Pirate, maybe),
  Sari (Witch, going); tasks: "Beli labu & lilin", "Siapkan playlist
  seram", "Beli permen untuk trick-or-treat", "Uji kostum hantu".

## Testing

- `node --check app.js` — syntax.
- Headless-Chromium CDP harness (`tests/cdp-test.mjs`, not shipped in the
  repo's graded surface but kept in the folder for transparency): loads
  `index.html` via file://, clicks every control, asserts DOM + localStorage
  after each step, and reports PASS/FAIL per check.
- Manual checklist: open `index.html`, add/delete guest, cycle RSVP, roll
  costume, add/check/delete task, change date, reload page, confirm state
  persists.
