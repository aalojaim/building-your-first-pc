# Building Your First PC

A free, self-paced e-learning module that teaches first-time builders how to plan, assemble, start and troubleshoot a desktop PC.

Created by ENGH 388 Group 3 (George Mason University): Ahmed Al Ojaimi, Mohanned Ibrahim, Baraa Al Mashhadani and Randy Siles.

## How to publish with GitHub Pages

1. Upload every file in this folder to the top level of the repository (`index.html` must not be inside a subfolder).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main**, and the folder to **/(root)**. Click **Save**.
4. After 1–2 minutes the site is live at `https://<username>.github.io/<repository-name>/`.

## What's inside

| File | What it does |
|---|---|
| `index.html` | The page shell: header, progress bar, footer, glossary pop-up |
| `css/styles.css` | All styling (one shared template for every screen) |
| `js/figures.js` | Diagrams drawn in SVG, each with a text description for screen readers |
| `js/content.js` | Sections, learning objectives, glossary, Plan My PC parts and prices, checklists |
| `js/lessons-a.js` | Welcome, Know Your Components, Budget and Purpose |
| `js/lessons-b.js` | Checking Compatibility, Workspace and Safety, Step-by-Step Assembly |
| `js/lessons-c.js` | First Startup and OS Install, Troubleshooting, Final Review, About, References |
| `js/app.js` | Navigation, saved progress, pop-ups, activities and the final quiz |

No build step, accounts or downloads are needed. Progress is saved only in the learner's browser.

## Updating prices

Plan My PC prices live in `js/content.js` under `planner.parts`. The example builds are in `js/lessons-a.js` (page `budget-2`). Prices are examples from early December 2026.
