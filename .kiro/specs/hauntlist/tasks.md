# Tasks — HauntList (Kiroween 2026, Costume Contest)

> Status is tracked here as the work lands. Tasks 1–9 were executed manually
> by the developer, in order. Kiro credits (4,000, bonus kiroween2-6) were
> redeemed 3 Dec 2026 and the Kiro agent login was completed the same day —
> Task 10 is the first task executed by the Kiro agent.

- [x] 1. Create project skeleton
  - [x] 1.1 Create folder `kiroween-hauntlist/` with `.kiro/specs/hauntlist/`,
    `.kiro/steering/`, `.kiro/hooks/`
  - [x] 1.2 Write `requirements.md` (this spec), `design.md`, `tasks.md`
  - [x] 1.3 Write steering docs (`product.md`, `tech.md`, `structure.md`)
  - [x] 1.4 Write one hooks config (JS syntax check on save) + hooks README
- [x] 2. Build the app shell
  - [x] 2.1 `index.html`: header (party name, date, countdown), guest
    section, costume randomizer, tasks section, footer
  - [x] 2.2 `styles.css`: dark Halloween theme, floating ghosts, responsive
    layout, no external assets
  - [x] 2.3 `app.js`: state object, load/save localStorage, render()
- [x] 3. Implement guest list (Requirement 1)
  - [x] 3.1 Add guest (name + optional costume), empty-name guard + hint
  - [x] 3.2 RSVP cycle maybe → going → cant → maybe
  - [x] 3.3 Delete guest; RSVP filter (All/Going/Maybe/Can't come); live counts
- [x] 4. Implement costume randomizer (Requirement 2)
  - [x] 4.1 Built-in list of 30 costume ideas; "Summon" button + result area
  - [x] 4.2 Per-guest dice button fills that guest's costume with a random idea
  - [x] 4.3 Editable costume text field per guest, saved on change
- [x] 5. Implement countdown (Requirement 3)
  - [x] 5.1 Live days/hrs/min/sec countdown to party date, 1s tick
  - [x] 5.2 Party date picker persists + restarts countdown; today/past states
  - [x] 5.3 "Days until Halloween" chip (next 31 October)
- [x] 6. Implement tasks checklist (Requirement 4)
  - [x] 6.1 Add task, empty-text guard + hint; toggle done; delete task
  - [x] 6.2 Progress bar + "x of y done" (incl. 0-task and all-done states)
- [x] 7. Implement persistence + seed data (Requirement 5)
  - [x] 7.1 Save/load `hauntlist-v1`; corrupt-state fallback to seed
  - [x] 7.2 First-run demo seed (3 guests, 4 tasks); "Reset demo data" button
- [x] 8. Polish + verify (Requirement 6)
  - [x] 8.1 `node --check` on app.js; no external requests (check HTML/CSS/JS)
  - [x] 8.2 Headless-Chromium CDP test: click every control, assert DOM +
    localStorage (see `tests/cdp-test.mjs` + `tests/TEST-RESULTS.md`)
  - [x] 8.3 Mobile-width render check (~390px, no horizontal overflow)
- [x] 9. Repo hygiene for submission
  - [x] 9.1 README.md (run instructions, features, value proposition)
  - [x] 9.2 LICENSE (Apache-2.0)
  - [x] 9.3 .gitignore that does NOT exclude `/.kiro` (verified)
  - [x] 9.4 BUILD-REPORT.md (what was built, Kiro CLI status, gaps before submit)

- [x] 10. Export guest list (Requirement 7) — Kiro agent task (Dec 2026)
  - [x] 10.1 "Export list" button in the guest section; downloads a plain-text party summary (party name + date, guests with name/costume/RSVP, tasks with done state) as `hauntlist.txt` via a Blob download, no network
  - [x] 10.2 Empty guest list: button still works (exports party name/date + "No guests yet" line)
  - [x] 10.3 Verify: `node --check` on app.js; headless-Chromium test — click Export, assert a download/blob is produced and content matches the visible list; mobile-width check (~390px, no overflow)
