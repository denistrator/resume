# AGENTS.md

## Project and documentation

This repository builds Denis Belevtsov's single-page, multilingual resume as a static website.
It contains a customized TARS 1.15.1 builder, Gulp 4 tasks, Handlebars templates, SCSS, and
plain browser JavaScript. There is no backend, database, client router, or application framework.

Read [docs/README.md](docs/README.md) for the documentation map,
[docs/architecture.md](docs/architecture.md) for the system design,
[docs/development.md](docs/development.md) for workflows and verification, and
[docs/resume-content.md](docs/resume-content.md) and
[docs/i18n-pattern.md](docs/i18n-pattern.md) before changing resume copy.
The root READMEs provide matching English and Russian project overviews.
`docs/en/` / `docs/ru/` describe upstream TARS defaults; the checked-in implementation
and project-specific docs take precedence. Keep both root READMEs aligned when changing them.

## Setup and commands

Use Node >=22.19 (`package.json`); deployment CI uses Node 22. Install local dependencies
with `npm ci` and install TARS-CLI separately if missing (`npm install -g tars-cli --ignore-scripts`,
as in CI). Many builder dependencies come from TARS-CLI rather than this package's manifest.
Do not run `tars init` on this already initialized checkout for routine development.
For production builds, run `npx playwright install --only-shell chromium` to install the
browser used by the [ResumeATS gate](docs/development.md#resumeats-gate).

```bash
tars run build-dev             # one-shot build into dev/
tars dev --lr                  # watchers + BrowserSync at http://localhost:3004
tars dev                       # watchers, without BrowserSync unless --lr/--tunnel is set
tars build --min               # minified production build
tars build --silent            # production build with ordinary CSS/JS references
tars build --release           # minified CSS/JS with random build hash in filenames
tars run check-public-repository
tars run check-ats --flags "--min"  # build, regenerate PDFs and check the English export
npm run check:lighthouse           # audit an existing minified production build
```

`npx --no-install gulp <task>` only works if all required builder packages are locally
resolvable; `npm ci` alone does not guarantee this. Do not download unrelated replacement
tooling merely to run a check. See development docs for troubleshooting.

There is **no automated test suite**. `npm test` is a placeholder that exits 1.
Verify changes with `tars build --min`, review the task log for errors, and inspect generated
HTML/assets. UI or runtime changes also need relevant browser checks.
Run `npm run check` for Biome checks and `npm run format` to format supported files.
Biome is separate from the TARS build. Report which checks you actually ran.

## Where to edit

- `markup/pages/index.html`: page composition; `_template.html` is a scaffold, not an output page.
- `markup/components/<name>/`: HTML partials, optional SCSS and browser JS, `data/data.js`.
- `markup/static/scss/entry/main.scss`: resume stylesheet entry, importing service/common styles and components.
- `markup/static/scss/entry/404.scss`: error-page styles layered after the main stylesheet on the 404 page.
- `markup/static/scss/entry/partials/_components.scss`: register component styles here.
- `markup/static/scss/common.scss` and `common/`: shared layout, typography, browser UI.
- `markup/static/scss/vars.scss`: light/dark CSS custom properties and SCSS typography variables.
- `markup/static/img/`: images; `markup/static/misc/`: copied site-root files, favicons and PDFs.
- `tars/user-tasks/`: project-specific translation, publishing and helper tasks.
- `tars/tasks/` and `tars/watchers/`: customized builder internals; inspect before assuming upstream behavior.
- `.github/workflows/deploy.yml`: builds and publishes `builds/` to Cloudflare Pages and GitHub Pages.

Production builds use `.build-staging/` for intermediate files so the development preview can keep serving `dev/`.
Never hand-edit generated `dev/`, `.build-staging/`, `builds/`, sprite SCSS or generated
`translations.json`. Production generates PDF downloads from staged HTML. Source PDFs serve as development downloads.
Keep unrelated local/untracked files untouched.

## Runtime and content contracts

Header UI icons come from the pinned `@phosphor-icons/core` npm package, using regular-weight SVGs.
The custom `PhosphorIcon` helper in `tars/user-tasks/html/helpers/handlebars-helpers.js` inlines only
referenced icons at build time. Use package names directly, for example
`{{PhosphorIcon iconName="linkedin-logo" className="header-icon" iconWidth="24" iconHeight="24"}}`.
Use the built-in `Icon` helper for local SVG symbols from `markup/static/img/svg/`.
The TARS SVG symbols workflow is enabled, with injection through `%=symbols=%` in page templates.
Keep Phosphor icons in `PhosphorIcon` and custom/local symbols in `Icon`; both are supported.
Keep the Phosphor license in `markup/static/misc/licenses/phosphor-icons.txt` synchronized on upgrades.

The page includes head/pre-init scripts, header, sections, and footer. The main column contains employment history,
selected achievements, Magento engineering experience, technical leadership, modern full-stack development and
AI-assisted engineering. The sidebar contains technical skills and languages. Preserve semantic headings, skip
link, focus states, responsive and print behavior.

**JavaScript uses the concat workflow, not Webpack.** `js:processing` selects
`js:concat-processing`; `webpack.config.js` is for the inactive modular workflow.
Component JS is picked up automatically, Babel-transformed and concatenated into `main.js`.
`markup/static/js/main.js` is a placeholder and is not included by the active concat task.
Data files and underscore-prefixed JS are excluded. Keep component scripts isolated in IIFEs
and avoid depending on glob order. The page loads the bundle with `async` at the end of body.

Data files declare `const data = { '<component-folder>': { ... } };`; they are executable
build input, not JSON or CommonJS exports. Keep the root key identical to the folder name.
Translations use `{ en, ru, uk, he }` or a sole `{ default: 'shared value' }` object.
Use camelCase translation namespaces for hyphenated component folders (`soft-skills` → `softSkills`).
Pair initial English rendering (`{{t 'key'}}` or `.en` fields in loops) with `data-i18n`
and `data-i18n-attr` for runtime updates. Preserve array-index key alignment.
Use `{{t key plain=true}}` for picker labels and attributes that need build-time escaping.
Runtime translations use text nodes, explicit `<br>` elements and template-declared attributes.

Keep these contracts synchronized across inline scripts, component JS and styles:

| Contract | Meaning |
| --- | --- |
| `preferred-lang` localStorage | `en`, `ru`, `uk`, `he`; the header picker selects a locale directly |
| Root `lang` and `dir` | `he` uses `rtl`; `en`, `ru`, and `uk` use `ltr` |
| `data-pending-lang` / `data-lang-ready` | pre-init to language-switcher handoff and page visibility |
| `theme` localStorage / `data-theme` | persisted light/dark preference and CSS theme selector |
| `Resume-en.pdf`, `Resume-ru.pdf`, `Resume-uk.pdf`, `Resume-he.pdf` suffixes | runtime PDF link rewriting |

## Accessibility and contrast

Always target **WCAG 2.2 AAA contrast**, in both themes and every settled authored interaction state.
Per the user’s decision, intermediate frames during theme color transitions are excluded.
Normal text needs >=7:1; large text needs >=4.5:1. Prefer >=7:1 for all text. AAA focus appearance
also requires an indicator area at least a 2px perimeter and >=3:1 focused/unfocused change;
the project targets >=7:1 focus-color contrast. Measure outline area and clipping rather
than assuming a 2px inset ring passes. Meaningful non-text
cues still require >=3:1; do not invent a separate AAA 7:1 icon requirement.
Check alpha, inherited opacity, hover/selected/feedback/print surfaces, and focus clipping.
Run `tars run check-contrast` plus the production build after contrast-related changes.
Read [docs/accessibility.md](docs/accessibility.md) for thresholds, coverage and verification limits.

The pre-render `before-page-content/theme-switcher.html` applies the stored/system theme.
Runtime logic lives in `header/reading-mode-toggle.js` and owns the responsive
`.appearance-picker` (System, Light, Dark), optional storage, system changes, color-scheme,
theme-color metadata and temporary print appearance. Keep that state synchronized.

## Builder and style conventions

Use `resume` in English copy, documentation and tool output. Capitalize it according to the surrounding text.

`gulpfile.js` initializes the global `tars` through `tars/tars.js`, then registers system and
user tasks. `tars.require()` resolves CLI-owned packages when `process.env.npmRoot` is set;
ordinary `require()` resolves local dependencies. `tars.flags`, `tars.options`, `tars.config`,
`tars.packages`, and `tars.isDevMode` are shared across tasks. `isDevMode` depends on
min/release flags, not the task name. Active concat CSS/JS sourcemaps require watch mode.

Use four spaces, LF, single quotes and semicolons for JS; follow surrounding template/SCSS
formatting. `package.json` uses two spaces. See `biome.json` for formatter settings and file-specific overrides.
`plugins-config.json` contains comments and `insert(...)` substitutions: do not parse it as strict JSON.
Keep TARS tokens (`%=static=%`, `%=symbols=%`, `%=hash=%`, `%=min=%`) in source templates.

The production build runs `check-public-repository` against **Git index contents**, not
unstaged or untracked files. Do not bypass a failure or stage user files merely to satisfy it.
Build and checks are local; publishing is separate. Pushing `master` triggers deployment.
Publish changes only when the user requests it.
