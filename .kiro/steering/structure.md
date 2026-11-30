# Steering — Structure

```
kiroween-hauntlist/
├── index.html                 # App shell + layout (loads styles.css, app.js)
├── styles.css                 # All styling (dark Halloween theme)
├── app.js                     # All logic (state, persistence, render, events)
├── README.md                  # Run instructions, features, value proposition
├── LICENSE                    # Apache-2.0
├── .gitignore                 # Node/OS junk only — MUST NOT exclude /.kiro
├── BUILD-REPORT.md            # Build log, Kiro CLI status, gaps before submit
├── tests/
│   ├── cdp-test.mjs           # Headless-Chromium CDP interaction test
│   └── TEST-RESULTS.md        # Test run output
└── .kiro/
    ├── specs/
    │   └── hauntlist/
    │       ├── requirements.md   # EARS-style requirements (this spec)
    │       ├── design.md         # Architecture + design decisions
    │       └── tasks.md          # Implementation task list + status
    ├── steering/
    │   ├── product.md          # Product vision + principles
    │   ├── tech.md             # Stack + coding conventions
    │   └── structure.md        # This file — repo layout
    └── hooks/
        ├── on-save-js-check.json  # Hook: syntax-check JS on save
        └── README.md              # What the hook does + honesty note
```

## Rules

- App code lives in the repo root (`index.html`, `styles.css`, `app.js`) so
  the demo is one double-click away.
- Specs live in `.kiro/specs/hauntlist/`; steering in `.kiro/steering/`;
  hooks in `.kiro/hooks/`. Nothing Kiro-related is git-ignored.
- Test tooling lives in `tests/` and is not part of the app itself.
- Keep file names lowercase, hyphenated, no spaces.
