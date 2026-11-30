# Hooks

Kiro hooks automate actions around agent events (e.g. run a check after a
file is saved). This repo has one hook:

- `on-save-js-check.json` — after any `*.js` file is saved, run
  `node --check` on it. A syntax error is caught immediately instead of at
  demo time.

## Honesty note

This hook config was **authored manually** by the developer following Kiro's
documented hooks format. It has never been executed by the Kiro agent,
because the Kiro agent could not run on the build machine (Kiro CLI 3.7.1
installed, but not logged in — login requires the owner's browser OAuth or
a KIRO_API_KEY; see `BUILD-REPORT.md`). Do not claim in the submission
write-up that Kiro executed this hook — the truthful statement is that the
hook exists in the repo as part of the spec-driven setup and the same check
was run manually during development (`node --check app.js` passes).
