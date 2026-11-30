# 🎃 HauntList — Halloween Party Planner

**Kiroween 2026 · Costume Contest entry** — a spooky-good Halloween party
planner that runs entirely in your browser. No account, no server, no
tracking. Built solo by YUSUFID2.

## What it does

- **👻 Guest list** — add guests with a name and costume, cycle RSVP status
  (Maybe → Going → Can't come), filter by RSVP, delete guests, live counts.
- **🎲 Costume idea randomizer** — "Summon a costume idea" picks from 30
  spooky ideas; every guest also has a 🎲 dice button to fill their costume
  with a random one.
- **⏳ Spooky countdown** — live days/hours/mins/secs countdown to your party
  date, plus a "days until Halloween" chip.
- **🕷️ Party prep checklist** — add, check off and delete tasks, with a
  progress bar ("x of y done").
- **💾 Everything persists** — all data lives in `localStorage`, so closing
  the tab never loses your party. First run seeds a demo party; "Reset demo
  data" restores it.

## Value proposition

Most party planners are generic, account-gated and bloated. HauntList is
Halloween-native: the countdown, the costume randomizer and the spooky
visuals *are* the product, not a theme pack — and it respects your privacy
because nothing ever leaves your browser.

## How to run

No build step, no install, no network:

1. Double-click `index.html` — or serve the folder with any static server,
   e.g. `python3 -m http.server` then open http://localhost:8000
2. That's it. Add guests, roll costumes, tick off tasks.

## Project layout

```
index.html / styles.css / app.js   — the app (zero dependencies)
.kiro/specs/hauntlist/             — requirements, design, tasks (spec-driven)
.kiro/steering/                    — product / tech / structure guidance
.kiro/hooks/                       — hook configs (JS syntax check on save)
tests/                             — headless-Chromium CDP interaction test
```

## How it was built (honest note)

This project follows Kiro's spec-driven workflow: requirements → design →
tasks → implementation, with steering docs and a hook config in `.kiro/`.
**Kiro CLI 3.7.1 was installed on the build machine, but the Kiro agent
could not run there** — it is not logged in, and login requires the owner's
browser OAuth or a `KIRO_API_KEY`, neither of which was available. So the
code was written by hand following the specs in `.kiro/specs/hauntlist/`,
and the same checks the hook describes were run manually
(`node --check app.js`, plus a headless-Chromium interaction test).
The Devpost registration form truthfully says the author had never used
Kiro before this project ("Never" / tools "None (yet!)") — the `.kiro/`
folder is a genuine spec/steering/hooks setup, authored manually to the
documented format. See `BUILD-REPORT.md` for the full status.

## License

Apache-2.0 — see `LICENSE`.
