# Development

## Prerequisites and setup

Run commands from the repository root. `package.json` requires Node >=20; the deployment workflow
uses Node 20. `package-lock.json` is checked in, so use `npm ci` for a locked local install.
The builder additionally relies on TARS-CLI to supply packages missing from the local manifest.

```bash
npm ci
npm install -g tars-cli --ignore-scripts
```

The CLI installation command matches deployment CI. It is needed only if TARS-CLI is missing.
CLI dependencies are not pinned by the project's lockfile. Record Node/CLI versions when
investigating differences across machines. This checkout already includes initialized tasks and
source; `tars init` is a scaffolding/setup operation, not a normal prerequisite here.

## Command reference

| Command | Effect |
| --- | --- |
| `tars build-dev` | Rebuilds `dev/` once, without watchers |
| `tars dev --lr` | Rebuilds and watches; BrowserSync serves `http://localhost:3004` |
| `tars dev` | Rebuilds and watches without starting BrowserSync |
| `tars build` | Rebuilds staging and `builds/`; references ordinary CSS/JS |
| `tars build --min` | Builds minified output; matches deployment CI |
| `tars build --release` | Selects minified assets with a random per-build filename hash |
| `tars start check-public-repository` | Checks indexed paths and blobs for public-repository rules |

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

Edit `markup/components/<component>/data/data.js`. Add English, Russian and Ukrainian values
or a sole `default` value for content shared across languages. Keep the component root key
identical to its folder. Follow [the localization guide](i18n-pattern.md), including the camelCase
runtime namespace for a hyphenated folder. Keep template array positions and translation keys
aligned. Follow the [resume content guide](resume-content.md) for wording and the approved scope
of experience claims.
PDF downloads under `markup/static/misc/media/` are manual exports of the built resume page,
not outputs of the TARS build. After changing resume content:

1. Build and serve `builds/` over HTTP; choose the required locale and reload to verify its
   saved-language load, title and complete employment location.
2. In Chrome, export A4 portrait with 10 mm margins and disable browser headers, footers,
   and background graphics. The five-page exports use 95% scale for English and 92% for
   Russian and Ukrainian. Restore the browser's default scale after exporting.
3. Inspect every rendered page for glyphs, clipping and heading/item breaks, and verify the
   extracted text and clickable email, LinkedIn, and canonical resume links. Compare text with
   the localized website, including section order, dates, metrics, and language proficiency.
   Confirm that language names stay beside their levels
   and that Cyrillic к (U+043A) extracts correctly with the Arial print font. Print styles keep
   headings with the following content and list items together where possible.
4. Replace each existing `Belevtsov Denis - Resume-<locale>.pdf` source file, then rebuild to
   copy the replacements into production output. A successful build alone does not verify PDFs.

PDF text extraction and reading-order checks provide local ATS evidence. External ATS ingestion
requires testing with the service in question.

### Components and interactions

Use `markup/components/_template/` as a shape reference. Add the HTML partial to page/section
composition with `{{> name/name}}`. Register its SCSS in
`markup/static/scss/entry/partials/_components.scss`. A non-underscore component `.js` file
is automatically included by the concat workflow; do not wire it through the inactive
`markup/static/js/main.js` entry. Use a self-contained IIFE with DOM guards and explicit event handling.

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
`webp-lossless` converts content PNGs to WebP in the source folder when explicitly invoked;
it is not part of the build and does not automatically rewrite template references.

### Build changes

Prefer `tars/user-tasks/` for custom tasks/helpers. Existing `tars/tasks/` and watchers have
project modifications, so inspect those implementations before replacing or updating TARS.
`plugins-config.json` contains comments and `insert(...)` substitution expressions and must be
handled with its existing parser. `tars-config.js` controls which alternative pipeline is active;
a configured Webpack bundler does not make Webpack active under the concat workflow.

## Verification

There is no automated unit/E2E suite. `npm test` always fails with the placeholder message.
For source/build changes, run:

```bash
npm run check:contrast
DISABLE_NOTIFIER=1 tars build --min
```

Read the full task log as well as the exit status. Several streams use error handlers that
can finish without failing the process. Confirm `builds/index.html`, `builds/translations.json`,
referenced JavaScript, embedded CSS and required assets exist. Search HTML for missing-translation
markers and unexpanded TARS/Handlebars tokens. Check all three PDF downloads are present.
`build-dev` alone does not exercise the public-repository gate or production inlining.

For interactive/style changes, serve output over HTTP and check:

- Initial English render and fresh loads with saved Russian/Ukrainian preferences.
- Full language cycle, translated attributes/title, root `lang` and PDF link suffixes.
- System/Light/Dark appearance selection, persisted explicit choices and live system preference behavior.
- AAA text contrast and focus indicator area/visibility in both themes and hover/selected/feedback states;
  see [accessibility policy](accessibility.md) for exact text, non-text and focus thresholds.
- Desktop and narrow layouts, including both sides of the 768px panel and 1024px sidebar
  transitions, plus print preview.
- Keyboard navigation, skip link, tooltip Enter/Space/Escape and outside-click closing.
- Email copying in an environment where the Clipboard API is available.
- Network failures for `translations.json` and console errors where relevant.

After publishing a content change, check the GitHub Pages site and Cloudflare mirror against the
reviewed build. Compare the localized content, metadata, discovery files, and each PDF download.
Use [the SEO checks](seo.md) to verify canonical and missing-route behavior.

`.eslintrc`, `.eslintignore` and Prettier configuration express formatting expectations, but
linting is disabled in TARS and ESLint/Prettier are not declared local tools. If an appropriate
ESLint version is already available, target JavaScript explicitly (for example,
`eslint 'markup/**/*.js'`); an unqualified `npx eslint` may download an incompatible newer tool.
Do not describe linting as an enforced build gate.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Missing framework package | TARS-CLI installation and CLI invocation; local `npm ci` is only part of setup |
| BrowserSync never starts | Use `--lr`; check port override and port 3004 availability |
| Translation JSON changes but initial English HTML stays old in watch mode | Handlebars helper caches JSON; restart the dev process or use a fresh one-shot build |
| `[missing: ...]` / `[missing lang: ...]` in HTML | Data root/schema, key casing and translation-task ordering |
| Page remains hidden | Check the `.js` visibility rule and five-second inline fallback in language-pre-init; storage errors should reveal immediately, while pending ru/uk startup reveals after the timer |
| Translation differs after switching | Runtime escapes HTML except `<br>`; initial `SafeString`/triple-brace rendering differs |
| Public-repository check reports old content | It reads indexed blobs, not unstaged edits; inspect staging intentionally |
| Successful command but missing output | Look for swallowed task errors and inspect artifacts directly |

See [operations and limitations](operations.md) for the precise boundaries of these behaviors.
