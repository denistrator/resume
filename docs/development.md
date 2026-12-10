# Development

## Prerequisites and setup

Run commands from the repository root. `package.json` requires Node >=22.19; the deployment workflow
uses Node 22. `package-lock.json` is checked in, so use `npm ci` for a locked local install.
The builder additionally relies on TARS-CLI to supply packages missing from the local manifest.

```bash
npm ci
npm install -g tars-cli --ignore-scripts
npx playwright install --only-shell chromium
```

The CLI installation command matches deployment CI. It is needed only if TARS-CLI is missing.
CLI dependencies are not pinned by the project's lockfile. Record Node/CLI versions when
investigating differences across machines. This checkout already includes initialized tasks and
source; `tars init` is a scaffolding/setup operation, not a normal prerequisite here.

## Command reference

| Command | Effect |
| --- | --- |
| `tars run build-dev` | Rebuilds `dev/` once, without watchers |
| `tars dev --lr` | Rebuilds and watches; BrowserSync serves `http://localhost:3004` |
| `tars dev` | Rebuilds and watches without starting BrowserSync |
| `tars build --min` | Builds minified production output with both gates; matches deployment CI |
| `tars build --silent` | Builds production output with ordinary CSS/JS references |
| `tars build --release` | Selects minified assets with a random per-build filename hash |
| `tars run check-public-repository` | Checks indexed paths and blobs for public-repository rules |
| `tars run generate-pdfs` | Regenerates PDFs in an existing `builds/` directory |
| `tars run check-ats --flags "--min"` | Builds, generates PDFs, and requires 100/100 from ResumeATS |
| `tars run check-ats-pdf --flags "--pdf ./resume.pdf"` | Scores the specified PDF without rebuilding |

Use the TARS CLI for local development. It can exit with status 0 even when a task reports
an error, so check the task log. CI runs `node tars/run-task.js build --min` to get Gulp’s
actual exit status.

Production builds stage files in `.build-staging/` and publishable output goes to `builds/`.
You can run `tars build --min` during a live-reload session. BrowserSync keeps serving `dev/`.
Sass resolves generated sprite imports from the active build's sprite directory. A production
build does not depend on sprite styles left in the source tree by a development build.

`BROWSERSYNC_PORT` can override port 3004. `DISABLE_NOTIFIER=1` disables desktop notifications
for unattended commands. `--tunnel` also enables BrowserSync and exposes a tunnel, so use it
only when that sharing is intended.

Gulp aliases exist for `build-dev`, `dev`, `build` and `init`. A fallback such as
`npx --no-install gulp build --min` only works when every framework package can resolve locally.
The local package manifest intentionally does not contain the full TARS toolchain; a missing
`gulp-util` or another framework dependency is a setup problem, not a template compilation error.

## Common edits

### Resume content and translations

Edit `markup/components/<component>/data/data.js`. Add English, Russian, Ukrainian, and Hebrew values
or a sole `default` value for content shared across languages. Keep the component root key
identical to its folder. Follow [the localization guide](i18n-pattern.md), including the camelCase
runtime namespace for a hyphenated folder. Keep template array positions and translation keys
aligned. Follow the [resume content guide](resume-content.md) for wording and the approved scope
of experience claims.
Production exports all four downloadable PDFs from the staged site using Chromium.
It prints A4 with 10 mm margins at 95% scale for English and 92% for Russian, Ukrainian, and Hebrew.
Run `tars run generate-pdfs` to regenerate PDFs from an existing `builds/` directory,
or pass another built directory with `tars run generate-pdfs --flags "--directory path/to/site"`.
For paths containing spaces, use `RESUME_PDF_DIRECTORY="/path/to/built site" tars run generate-pdfs`.
The generator reports missing or empty translations by locale and key before writing PDFs.
It checks both `data-i18n` content and `data-i18n-attr` attributes in the built page across all four locales.
Source PDFs provide development download links. Production replaces their staged copies.
Check the exported layout, text extraction, links, and localized content when changing print styles.
For Hebrew, check that every PDF page contains selectable Hebrew text and that
text and clickable contact links stay within the printed page bounds.

PDF text extraction and reading-order checks provide local ATS evidence. External ATS ingestion
requires testing with the service in question.

### Components and interactions

Use `markup/components/_template/` as a shape reference. Add a resume section to
`markup/components/sections/sections.html` with `{{> name/name}}`. Register its SCSS in
`markup/static/scss/entry/partials/_components.scss`. A non-underscore component `.js` file
is automatically included by the concat workflow; do not wire it through the inactive
`markup/static/js/main.js` entry. Use a self-contained IIFE with DOM guards and explicit event handling.

After adding a localized component, run `tars run build-dev`. Check that the new namespace appears
under `en`, `ru`, `uk`, and `he` in `dev/translations.json`, then verify the text and translated
attributes by cycling languages on the page.

Preserve localization attributes, semantic structure, ARIA state, keyboard behavior,
focus indicators, mobile layout and print presentation. New state should fit existing DOM
contracts rather than assume a framework lifecycle.

### Styling and assets

Use `vars.scss` for theme values, shared `common/` files for site-wide rules and component SCSS
for local styles. Inspect the import order in [architecture](architecture.md) before moving rules.
The project uses Sass imports and builder-generated sprite files; do not migrate its preprocessor
structure as an incidental part of a content edit.

Use logical CSS properties for spacing, borders and positioning that follow text direction.
Use physical width and height for sizing. Viewport breakpoints, browser scrollbar controls
and artwork coordinates also use physical axes.

Use Phosphor's regular SVGs for UI icons through the existing Handlebars helper:

```handlebars
{{PhosphorIcon iconName="linkedin-logo" className="header-icon" iconWidth="24" iconHeight="24"}}
```

Use names from `@phosphor-icons/core/assets/regular/`. The helper reads the npm package at build
time and embeds only the requested SVG. Existing CSS sizes and colors the SVG through `currentColor`.

For local SVG symbols, place source files in `markup/static/img/svg/` and use the original helper:

```handlebars
{{Icon iconName="custom-logo" className="header-icon" iconWidth="24" iconHeight="24"}}
```

This example requires adding `custom-logo.svg` first; keep only local SVGs the site uses.
The enabled TARS symbols workflow generates metadata and a sprite; page templates inject it
with `%=symbols=%`. Watch mode rebuilds symbols and HTML when these files change.
When updating the package, also refresh its license notice in
`markup/static/misc/licenses/phosphor-icons.txt`.

Put content images in `markup/static/img/` and files that need root-relative output placement
in `markup/static/misc/`. Keep the `Resume-<language>.pdf` filename suffix expected by the switcher.

### Build changes

HTML minification uses Terser for inline JavaScript, including the language and theme pre-init
scripts. The startup scripts stay inline so they run before the page renders.

Prefer `tars/user-tasks/` for custom tasks/helpers. Existing `tars/tasks/` and watchers have
project modifications, so inspect those implementations before replacing or updating TARS.
`plugins-config.json` contains comments and `insert(...)` substitution expressions and must be
handled with its existing parser. `tars-config.js` controls which alternative pipeline is active;
a configured Webpack bundler does not make Webpack active under the concat workflow.

## Verification

There is no automated unit/E2E suite. `npm test` always fails with the placeholder message.
For source/build changes, run:

```bash
tars run check-contrast
DISABLE_NOTIFIER=1 tars build --min
```

Read the full task log as well as the exit status. Several streams use error handlers that
can finish without failing the process. Confirm `builds/index.html`, `builds/translations.json`,
referenced JavaScript, embedded CSS and required assets exist. Search HTML for missing-translation
markers and unexpanded TARS/Handlebars tokens. Check all four PDF downloads are present.
`build-dev` alone does not exercise the public-repository gate, ATS gate, or production inlining.

For interactive/style changes, serve output over HTTP and check:

- Initial English render and fresh loads with saved Russian, Ukrainian, and Hebrew preferences.
- Hebrew direction and mirrored layout at 320px, 390px, and a desktop width such as
  1280px. Check contact details, dates, keyboard focus, disclosure controls, and the
  Hebrew print view. Confirm that switching back to another locale restores LTR.
- Direct selection of all four languages, translated attributes and title, root `lang` and `dir`,
  and PDF link suffixes. At `30rem`, verify focus transfer between the native select and the wide
  menu. Test the menu by keyboard and pointer in both text directions and themes.
- Direct System/Light/Dark selection with the native select and desktop menu, including
  checked states, focus handoff, persisted choices and live system preference behavior.
- AAA text contrast and focus indicator area/visibility in both themes and hover/selected/feedback states;
  see [accessibility policy](accessibility.md) for exact text, non-text and focus thresholds.
- Desktop and narrow layouts, including both sides of the 768px panel and 1024px sidebar
  transitions, plus print preview.
- Keyboard navigation, skip link, tooltip Enter/Space/Escape and outside-click closing.
- Email copying in an environment where the Clipboard API is available.
- Network failures for `translations.json` and console errors where relevant.

### Header picker regression checks

- At 479px and 480px with the default browser font size, verify that each picker has
  one visible control. Open each menu with Enter, Space and arrow keys. Check arrow
  navigation, Home/End, Escape, Tab/Shift+Tab, outside dismissal and one open menu at a
  time. Resize with focus inside and outside the picker. Check names and current-choice
  descriptions in all four languages, including Hebrew RTL, enlarged text and print.
- Delay the catalog and choose another language before the response arrives. Include
  choosing the applied language to cancel a pending choice. Check failed and stalled
  requests, retry, blocked storage and explicit preference persistence after startup
  falls back. Verify visible error feedback and the PDF link at both `/` and `/resume/`.
- In a disposable build, reorder the options and verify that English and System
  remain the defaults. Test a missing translation, punctuation in a localized
  attribute, supported line breaks and other markup displayed literally. Check that
  the initially rendered picker labels match their values after switching back to English.
- When profiling, compare the first catalog load and repeated cached selections on the
  same build mode and browser. Record request count, scripting time and layout separately.
  Check menu opening and resizing with the menu open in both text directions.

Record physical-device native picker and spoken screen-reader checks separately from
Chromium and WebKit automation.

After publishing a content change, check the GitHub Pages site and Cloudflare mirror against the
reviewed build. Compare the localized content, metadata, discovery files, and each PDF download.
Use [the SEO checks](seo.md) to verify canonical and missing-route behavior.

```bash
npm run check    # Verify formatting, lint rules, and import organization
npm run format   # Apply formatting to supported files
npm run lint     # Check lint rules
```

The checked-in `biome.json` carries over Xeni Studio’s recommended rules and strict style
checks. It covers resume components, custom TARS tasks, the task runner, and root JSON.
JavaScript keeps this repository’s four-space indentation and single quotes. The upstream
TARS builder, scaffolds, generated files, npm lockfile, and TARS plugin config with template
tokens are outside the Biome scope. Biome runs independently of TARS and CI.
Component data files omit trailing commas because TARS concatenates their outer object entries
with its own separators.

### ResumeATS gate

All production builds regenerate the PDFs, then check the new staged English PDF with the live ResumeATS checker before copying
files to `builds/`. The check runs without a job description. The checker uses English headings and
action verbs, so Russian, Ukrainian, and Hebrew PDFs use the separate localization and extraction
checks. The development build does not run the gate.

`tars run check-ats --flags "--min"` runs the production build and scores its fresh English export.
To check an existing PDF, run `tars run check-ats-pdf --flags "--pdf ./resume.pdf"`.
For paths containing spaces, use `RESUME_ATS_PDF="/path/to/Belevtsov Denis - Resume-en.pdf" tars run check-ats-pdf`.
On Linux, install browser system libraries with
`npx playwright install --with-deps --only-shell chromium`, as CI does.

The gate requires a score of 100/100. If Chromium is missing, ResumeATS is unreachable, or its
result format changes, the build fails until the check completes successfully. The browser
loads the checker and its assets for local scoring and blocks other requests. The check never
uses the optional AI review. See [ResumeATS](https://resumeats.io/) and its
[scoring guide](https://resumeats.io/how-the-score-works).

### PDF and ATS regression checks

- In a temporary copy of `builds/`, record the four PDF checksums. Remove
  `uk.header.summary` from the copied `translations.json` and run
  `RESUME_PDF_DIRECTORY="$fixture" tars run generate-pdfs`, where `$fixture` points to the copy.
  The task log should report `uk: header.summary` and all four checksums should match.
  Repeat with `ru.header.contactNavAria` to exercise an attribute-only translation.
  Restore the catalog, regenerate the PDFs, and compare the extracted Russian and Ukrainian
  summaries with the catalog after accounting for line breaks.
- Run `tars run check-ats-pdf` without a path. The task should report that a PDF is required.
  Pass the fresh English export explicitly and verify the filename and score in the log.
- Run `node tars/run-task.js build --min` on the complete resume. Expect four fresh PDFs, an
  English score of 100/100, and exit status 0. In a disposable checkout, omit Education from
  the page while keeping the source PDF intact. Repeat the CI command and expect a
  missing-Education finding, exit status 1, and no new production output. This probe
  scored 94/100 when verified.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Missing framework package | TARS-CLI installation and CLI invocation; local `npm ci` is only part of setup |
| BrowserSync never starts | Use `--lr`; check port override and port 3004 availability |
| Translation JSON changes but initial English HTML stays old in watch mode | Handlebars helper caches JSON; restart the dev process or use a fresh one-shot build |
| `[missing: ...]` / `[missing lang: ...]` in HTML | Data root/schema, key casing and translation-task ordering |
| Page remains hidden | Check the `.js` visibility rule and five-second inline fallback in language-pre-init. Storage errors reveal immediately, and the translation request also times out after five seconds. |
| Translation differs after switching | Runtime escapes HTML except `<br>`; initial `SafeString`/triple-brace rendering differs |
| Public-repository check reports old content | It reads indexed blobs, not unstaged edits; inspect staging intentionally |
| Successful command but missing output | Look for swallowed task errors and inspect artifacts directly |

See [operations and limitations](operations.md) for the precise boundaries of these behaviors.

## Lighthouse release gate

Build the production artifact, then audit it with the browser pinned by Playwright.

```sh
npx playwright install chromium
node tars/run-task.js build --min
npm run check:lighthouse
```

The command serves separate loopback origins for the root and `/resume/` mounts.
Lighthouse CI runs three serial navigations per mount and device profile. Every
run must score 100/100 in Performance, Accessibility, Best Practices and SEO.
The Agentic Browsing fraction must include passing accessibility-tree and layout
stability audits on both mounts. The root mount also requires a passing `llms.txt`
audit. All other applicable, scored Agentic audits must pass.

GitHub Pages currently serves `/resume/llms.txt` but returns 404 at the origin-root
`/llms.txt` Lighthouse requests. That audit is inapplicable on the project mount,
so the expected fractions are 3/3 at `/` and 2/2 at `/resume/`. The local server
preserves this distinction. Artifact checks do not measure production latency or
host headers. Keep the live SEO, RTL and manual accessibility checks.

Local runs keep HTML and JSON under `.lighthouse-reports/`. The deploy workflow
runs the same command before either host publishes and retains reports for seven
days, even on a score failure. Compare the individual audits and device profiles
in the report when diagnosing a failure.

Run `npm run check:lighthouse -- --clean` when no audit is running. It removes
local report directories older than seven days and keeps the newest run and the
newest run without a recorded pass, including failed or interrupted audits.

When updating Lighthouse or Chromium, verify all 12 runs with the pinned browser.
In a disposable report fixture, check that a 99/100 category score, a failed
Agentic audit, and a missing required audit each fail the gate. Verify the
workflow on a hosted runner and confirm a deliberate failure skips both
deployments while still uploading the reports.
