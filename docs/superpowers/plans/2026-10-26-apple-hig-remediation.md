# Apple HIG Remediation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix the access, clarity, localization and adaptability problems documented in the
[2026-10-26 audit](../../reviews/2026-10-26-apple-hig-audit.md), while preserving the resume's content,
three languages, contact URLs and two icon sources.

**Architecture:** Keep the current TARS/Handlebars/SCSS/plain-JavaScript application. Improve
progressive rendering first, then controls and state, followed by responsive content and secondary
output. Changes belong in source files; rebuild `builds/index.html` for verification.

**Tech Stack:** Node >=20, Gulp 4/TARS 1.15.1, Handlebars, SCSS, browser JavaScript,
Phosphor SVGs and TARS SVG symbols.

## Global constraints

- Preserve every profile URL, mailto address, download language and actual professional fact.
- Preserve `preferred-lang`, `data-theme` and `theme` preference compatibility.
- Keep `PhosphorIcon` for package icons and `Icon` for local symbols, including Djinni.
- Keep the warm palette and system font stack; do not add a frontend framework or icon runtime.
- Always target WCAG 2.2 AAA contrast: >=7:1 normal text, >=4.5:1 large text, and AAA focus
  appearance (>=2px-perimeter area and >=3:1 focused/unfocused change). Prefer >=7:1 all text
  and focus color. Meaningful non-text cues require >=3:1. Include alpha and settled authored states; intermediate theme-transition frames are excluded
  by the user’s decision. Preserve the requested color transitions.
- Run `npm run check:contrast` after color, opacity, state or surface changes; rendered checks
  remain necessary. See [accessibility policy](../../accessibility.md).
- Build generated files only; never edit `dev/` or `builds/` as source.
- Use four-space indentation and existing JS/SCSS conventions.
- There is no test suite. Use targeted reproductions, builds and documented browser checks;
  do not introduce a framework merely for this plan. Add focused automated regression coverage
  only if a specific state failure warrants it and the project adopts a test runner separately.
- Treat 44×44 CSS pixels as the chosen touch target, not a blanket claim about WCAG AA or native points.
- Task 1’s visibility fix is complete on master; copy-feedback contrast and header focus area
  were added as open follow-ups by the user.
- Task 2 is stashed for discussion. Task 3 is complete for the agreed scope.
- Task 4 is next; Tasks 5–7 remain open.

## Execution order and coverage

| Task | Findings | Deliverable | Dependency |
| --- | --- | --- | --- |
| 1 | HIG-01 | Readable page with optional, bounded initialization | None |
| 2 | HIG-02, HIG-04, HIG-05, HIG-06 | Reachable, understandable contact controls and clipboard feedback | 1 |
| 3 | HIG-03, HIG-11 | Contrasting focus and synchronized appearance | 1 |
| 4 | HIG-07, HIG-08 | Responsive reading order and scalable typography | 2 |
| 5 | HIG-09, HIG-10 | Explicit language choice and lossless localization | 1,2,3 |
| 6 | HIG-05, HIG-12, HIG-14 | Accessible TOEFL disclosure and reliable print layout | 3,4,5 |
| 7 | HIG-13 + all | Decorative symbol semantics and completed verification matrix | 1–6 |

Tasks 1, 2 and 5 contain functional regressions to reproduce before edits. Task 4 is a
recommended product/layout change and should be reviewed visually as its own deliverable;
it is not a prerequisite to fixing the confirmed access failures.

## Shared interfaces to keep changes coordinated

The language script remains responsible for `document.documentElement.lang` and translating
`[data-i18n]` / `[data-i18n-attr]`. Other scripts read `document.documentElement.lang` when they
need the current locale; no new event bus or globals are required.

The clipboard status node uses this contract:

```handlebars
<p id="contact-status" class="visually-hidden" role="status" aria-live="polite"
   data-success="{{t 'header.copySuccess'}}" data-failure="{{t 'header.copyFailure'}}"
   data-i18n-attr="data-success:header.copySuccess;data-failure:header.copyFailure"></p>
```

Task 2 creates `header.copySuccess` / `header.copyFailure` in component data, and Task 5's
existing attribute translation mechanism keeps them current. The clipboard script writes text
into this persistent node; it never changes the button's accessible name to announce success.

The appearance button uses `[data-appearance-toggle]` and cycles `system` → `light` → `dark`.
State spans use `data-appearance-state`; show only the current preference’s Phosphor icon.
Keep purpose, current preference and next-action text visually hidden for screen readers. Do not use `aria-pressed` for three states.
Persist `light` or `dark` in `theme`; System removes that storage key. The resolved root theme
is always `light` or `dark`. This preserves old saved values while restoring system tracking.
The language select uses `.language-select`, values `en`, `ru`, `uk`, and a visible localized label.
Use native button semantics for appearance and native select semantics for language.

### Task 1: Initial rendering — visibility complete; accessibility follow-ups open

**Agreed scope:** preserve the user's `.js`-qualified visibility rule and hide content briefly
for saved non-English preferences. Reveal on pre-init errors or after five seconds of stalled
startup. This replaces the draft's broader always-visible/AbortController implementation.

**Files:** `markup/components/before-page-content/language-pre-init.html`,
`docs/i18n-pattern.md`, `docs/operations.md`, `docs/development.md`, this plan and the audit log.

- [x] Preserve `:root:not([data-lang-ready]):is(.js){visibility:hidden}` so no-JavaScript loads
  remain visible.
- [x] Catch pre-init storage exceptions and immediately set `data-lang-ready`.
- [x] Treat English, missing and unsupported saved values as immediately ready.
- [x] Use `['ru', 'uk'].includes(saved)` for supported translated preferences and retain
  `data-pending-lang` for the runtime switcher.
- [x] Start an independent five-second inline timer that sets `data-lang-ready`. It must run
  even if the bundle is missing or the translation request never settles.
- [x] Preserve normal successful translation rendering without a flash of English before the
  fallback deadline. Allow late responses to apply; the reveal timer does not cancel fetch.
- [x] Run the production build and six targeted preference/error/timer checks. Verify in the
  generated HTTP page that storage errors reveal immediately and a stalled request reveals
  English after the fallback. No-JavaScript and normal en/ru loads remain correct.
- [x] Commit the visibility fallback and documentation separately before starting Task 2.

**Added follow-ups (moved from Task 3 at the user’s request):**

- [ ] Fix the light-theme copy checkmark: current `#22c55e` measures about 2.15:1, below
  the 3:1 meaningful-icon threshold. Scope: `header/header.scss`.
- [ ] Fix header focus area: a 40×40px control with a 2px inset ring has at most 304px²,
  below the 320px² reference. Preserve the user's compact icon-only layout.
  Scope: `header/header.scss` and shared focus styles if necessary.

**Remaining boundaries:** runtime storage operations are not globally guarded; requests are
not aborted, schema-validated or deduplicated by this change. Those draft mechanisms are not
required for the agreed HIG-01 visibility fix. A background/tab timer can be throttled by the
browser; five seconds is the requested foreground fallback, not a hard real-time guarantee.

### Task 2: Make header actions reachable and understandable

**Files:**
- Modify: `markup/components/header/header.html`
- Modify: `markup/components/header/header.scss`
- Modify: `markup/components/header/copy-email.js`
- Modify: `markup/components/header/data/data.js`
- Modify: `markup/static/scss/common/_global.scss`

**Consumes:** readable initial HTML and current three-language data.
**Produces:** stable targets, visible contact/location information and a localized status contract.

- [ ] At 320px and with Tab on desktop, reproduce the clipped copy action before changing CSS.
- [ ] Remove `tabindex="-1"` and separate the email link/copy button from the clipped icon item.
  Keep the mailto text visible/selectable; place the copy button beside it without relying on hover.
- [ ] Remove max-width expansion and overflow clipping from header action items. Keep location
  as readable text near the name/title, outside the row of button-like social actions.
- [ ] Group email/PDF, profile links and preferences in the markup. Keep profile icons compact,
  but expose concise labels on focus and where layout permits. Make “Download PDF” visible.
  Do not label the location as interactive.
- [ ] Set actual links/buttons to min-inline-size/min-block-size 2.75rem with a 1rem root, gap
  at least .5rem and wrapping. Size the clickable node itself, not just its parent's border.
  Remove inherited table layout that lets invisible content extend into neighbors.
- [ ] Add `.visually-hidden { @include visually-hidden; }` in shared styles and the status node
  defined above. Add these leaf translations to header data:

| Key | en | ru | uk |
| --- | --- | --- | --- |
| copySuccess | Email copied. | Адрес скопирован. | Адресу скопійовано. |
| copyFailure | Could not copy. Select the email address to copy it. | Не удалось скопировать. Выделите адрес электронной почты и скопируйте его. | Не вдалося скопіювати. Виділіть адресу електронної пошти та скопіюйте її. |

- [ ] Replace the clipboard handler with feature detection and try/catch around
  `navigator.clipboard.writeText(email)`. Set status.textContent from `dataset.success` or
  `dataset.failure`; preserve the translated button label. A visual copied state may clear after
  two seconds; repeated activation must clear the prior timer. Do not use a deprecated copy command.
- [ ] Build and verify real target rectangles at 320/375/768/1280px. Tab reaches copy; visible
  text is not clipped; link destinations are unchanged. Test resolved/rejected/missing clipboard
  API and repeat after each locale switch. Use a screen reader to confirm the status announcement.
- [ ] Commit: `fix: expose accessible contact actions and clipboard feedback`.

### Task 3: Fix AAA contrast and appearance state — complete (agreed scope)

**Files:** `markup/static/scss/vars.scss`, `common/_global.scss`,
`markup/components/header/header.html`, `header.scss`, `data/data.js`,
`markup/components/languages/languages.scss`,
`markup/components/before-page-content/theme-switcher.html`, `markup/components/head/head.html`,
`scripts/check-contrast.js`, `package.json`, project docs.
**Runtime:** restore `markup/components/header/reading-mode-toggle.js` as the runtime controller;
keep pre-render theme resolution separate and remove only obsolete two-state icon CSS.

**Consumes:** the current master header; Task 2 remains stashed.
**Produces:** AAA-target text palette, visible focus and one synchronized appearance controller.

- [x] Set settled palette text >=7:1 in both themes, including muted captions and tinted
  badge/link states. Focus colors are `#6b2d0d` light / `#fcd34d` dark; meaningful control
  borders and scrollbar thumbs pass >=3:1 token checks.
- [x] Move light copy-feedback contrast and header focus-area remediation to Task 1 follow-ups,
  per the user’s scope decision; preserve their current CSS in this commit.
- [x] Add an icon-only native button cycling System/Light/Dark with translated accessible text in `[data-appearance-toggle]`. Keep old saved
  light/dark values; System removes the `theme` key.
- [x] Refactor pre-render theme resolution in `theme-switcher.html`: reuse one function on startup
  and system changes, guard storage reads, and accept only saved light/dark values.
  Move runtime button activation, initialization, guarded storage, system changes, color-scheme,
  metadata and print restoration into `header/reading-mode-toggle.js` using `[data-appearance-toggle]`.
  Preserve the user's simplified markup/CSS; remove the obsolete two-state icon visibility block.
- [x] Keep 200ms eased theme color transitions, with a `prefers-reduced-motion: reduce`
  override to 0ms, as requested. Keep unrelated reduced-motion handling intact.
- [x] Assess transition frames: rendered 13px language-level text sampled about 4.24:1.
- [x] Retain color transitions and exclude intermediate frames from the contrast target,
  per the user’s explicit decision. Settled normal-text states still require >=7:1.
- [x] Add `npm run check:contrast` with 29 conservative token/state checks including alpha/gradient
  endpoint surfaces, and document AAA as the mandatory project target.
- [x] Re-run eight scratch pre-render/runtime checks after the split: initialization, full cycle,
  System tracking, explicit override, invalid preference, blocked storage, System print/restore,
  and explicit Dark print/restore. All pass with both media listeners active.
- [x] Recheck current browser build: all nine en/ru/uk × preference combinations fit at 320px;
  icon state, resolved theme, native scheme and metadata agree. Explicit Dark survives reload.
  Settled 1280px samples contain 130 visible text-bearing elements per theme, minima about
  7.54:1 light / 8.12:1 dark. Focus/feedback/transition failures are recorded above.
- [ ] Address 40×40px button hit target in Task 2 (stashed); the surrounding 46×46px item
  does not enlarge the actual button hit region.
- [ ] Verify actual Safari chrome, real print output and platform assistive rendering;
  metadata and simulated print restoration are verified, but these platform checks were not run.
- [x] Commit the accepted Task 3 palette/appearance implementation after scope reconciliation.

**Integration note:** when discussing/reapplying the Task 2 stash, preserve the new appearance
cycling button/controller and AAA tokens; do not resurrect its older two-state script.

### Task 4: Improve reading order and text adaptability

**Files:**
- Modify: `markup/components/sections/sections.html`, `sections.scss`, `sections-item.scss`
- Modify: `markup/static/scss/vars.scss`, `common/_layout.scss`, `common/_typography.scss`
- Modify: `markup/components/languages/languages.scss`
- Modify: `markup/components/employment/employment.scss`, `markup/components/header/header.scss`

**Consumes:** stable header controls. **Produces:** a coherent single-column story and flexible
wide layout. This is the plan's explicit layout recommendation, subject to visual review.

- [ ] Capture the existing 320px position of experience and 768px sidebar overflow.
- [ ] Use direct section partials in DOM order: experience, employment, achievements, hard skills,
  languages, soft skills. Remove the two rigid wrappers only after migrating their selectors.
  Use a single column by default. At a content-driven breakpoint around 72rem, allow a main
  column on the leading side and secondary skills/languages on the trailing side with CSS Grid.
  Do not make CSS `order` create a contradictory screen-reader reading sequence.
- [ ] Use `minmax(0, 1fr)` grid columns and `min-width:0` on children. Keep each long text block
  within a readable maximum near 65ch. Use overflow-wrap:anywhere only for unbroken identifiers.
  Replace the fixed 290px sidebar with a flexible secondary column in the 16–20rem range.
- [ ] Replace the absolute inset scrolling panel with normal document flow plus a centered
  max-width page. Preserve the warm background and modest page framing; remove overflow-x:hidden
  as a substitute for fixing overflowing children. Header top space should be bounded with
  `clamp(1.5rem, 4vw, 3rem)`, not a large percentage of container width.
- [ ] Define rem-based text tokens: body 1rem, secondary .9375rem, caption .875rem, line-height
  1.6; heading size `clamp(1.5rem, 2vw, 1.75rem)`. Apply them across descriptions, date labels,
  language details and employment; avoid leaving 11px/12px islands in the chart.
- [ ] Build and compare 320/375/768/1024/1280px in every locale. At 320px experience should begin
  within the first two viewports after the header, with no hidden professional content.
  Check actual browser text-only enlargement to 200% and zoom to 400%; expect no lost controls,
  clipped text or two-dimensional reading scroll. Record the test environment and actual widths.
- [ ] Review the changed desktop composition before integrating it with unrelated polish.
- [ ] Commit: `refactor: improve resume reading order and responsive typography`.

### Task 5: Make localization explicit and lossless

**Files:**
- Modify: `markup/components/header/header.html`, `language-switcher.js`, `data/data.js`
- Modify: `markup/pages/index.html`
- Modify: `markup/components/employment/employment.html`
- Modify: `docs/i18n-pattern.md`

**Consumes:** bounded translation loading and shared status-node contract.
**Produces:** `.language-select`, locale-preserving content and accurate structural labels.

- [x] Reproduce company/location loss through en → ru → uk → en before modifying the template.
- [x] Translate company and location in separate child spans (completed during the 2026-11-27
  full-stack content/PDF alignment). Keep the comma outside the
  translated values and only render it when location exists:

```handlebars
<p class="employment-company">
    <span data-i18n="employment.items.{{@index}}.company">{{company.en}}</span>{{#if location}},
    <span data-i18n="employment.items.{{@index}}.location">{{location.en}}</span>{{/if}}
</p>
```

- [ ] Remove data-i18n-attr on startDate/endDate ISO years; retain their actual datetime/text values.
- [ ] Add header keys `skipToContent`, `contactNavigation`, `languageLabel`, `languageLoading`,
  `languageFailure`. Populate all three locales; use “Skip to main content” / “Перейти к основному
  содержимому” / “Перейти до основного вмісту” for the skip link. Apply keys to the skip link and
  navigation aria-label so non-English pages no longer expose English structural UI.
- [ ] Replace `.lang-toggle` with a native select labeled “Language” / “Язык” / “Мова”, with
  option values en/ru/uk and self-names English/Русский/Українська. Update its value only after
  successful translation. While pending, disable this select only and set aria-busy=true.
  Reset aria-busy/disabled in `finally`; on failure restore the prior selection and announce a
  localized retry message through `#contact-status` without exposing a console-only failure.
- [ ] Keep the existing translation attribute protocol, root lang, saved preference and PDF
  rewriting. No language-dependent action may remove nested content or event-bearing controls.
  Use response data for current status strings; do not maintain a second translation dictionary.
- [ ] Build and inspect all runtime keys against generated JSON. Round-trip every language,
  asserting employer+location, contact URLs, status attributes, document title, aria labels
  and PDF suffixes. Test slow, failed and retried requests while leaving the resume usable.
- [ ] Commit: `fix: preserve resume content and expose explicit language choices`.

### Task 6: Correct TOEFL disclosure and print behavior

**Files:**
- Modify: `markup/components/languages/languages.html`, `languages.js`, `languages.scss`
- Modify: `markup/components/languages/data/data.js`
- Modify: `markup/static/scss/common/_global.scss`, `common/_layout.scss`
- Modify: `markup/components/sections/sections.scss`, `sections-item.scss`

**Consumes:** focus tokens, responsive typography and language updates.
**Produces:** a named detail disclosure, reachable targets and complete printed content.

- [ ] Replace the span role=button with `<button type="button">`. Give the panel a stable ID
  derived from the data index and link it with aria-controls; set aria-expanded on every toggle.
  Use a non-tooltip region with a localized “TOEFL score details” accessible label, keeping
  the proficiency level visible. Add a visible disclosure chevron using Phosphor.
- [ ] Preserve click/Escape/outside-click behavior if the desktop panel remains floating.
  Remove custom Enter/Space synthesis now handled by the native button. Escape closes and
  retains focus on the triggering button. Keep numeric scores next to bars; bars are decorative.
- [ ] Give the trigger at least 2.75rem block size; constrain the panel to available viewport
  width and verify all labels in Russian/Ukrainian without clipping.
- [ ] Resolve the contradictory no-print class: show the score content in print and hide its
  interactive trigger as appropriate. Do not depend on aria-hidden to determine print visibility.
- [ ] Explicitly set print wrapper position:static, height:auto, max-height:none, margin:0 and
  overflow:visible. Print sections in one column and reset screen-only grid/absolute positioning.
  Keep headings with the following text and avoid forcing a section taller than a page to stay
  together; allow long lists to break naturally.
- [ ] Build; verify native keyboard behavior, details naming, 320px bounds and focus retention.
  Use real print preview for A4 and Letter in every locale, including a saved dark preference.
  Check final footer and all employment/experience entries, not only the first printed page.
- [ ] Commit: `fix: make TOEFL details accessible and preserve printed resume content`.

### Task 7: Finish decorative SVG semantics and close the audit

**Files:**
- Modify: `tars/tasks/images/helpers/svg-symbols.svg`
- Modify: `tars/tasks/html/helpers/handlebars-helpers.js`
- Modify: `docs/development.md`
- Update: `docs/reviews/2026-10-26-apple-hig-audit.md` with verified resolution evidence

**Consumes:** unchanged local-symbol API and all previous tasks.
**Produces:** clean accessibility tree and recorded acceptance evidence.

- [ ] Add `aria-hidden="true" focusable="false"` to the injected sprite root and decorative
  `<svg>` rendered by the standard Icon helper. Keep Phosphor's existing decorative semantics.
  Do not put aria-hidden on a parent link/button or strip a meaningful accessible control name.
- [ ] Build; inspect for exactly the intended custom symbols and valid `<use>` targets.
  The generic image before the heading should disappear from the accessibility tree, and
  Djinni should still be announced as a named profile link.
- [ ] Run `DISABLE_NOTIFIER=1 tars build --min`, inspect the full log, run `git diff --check`,
  inspect generated HTML for missing markers and verify local assets/PDFs resolve.
- [ ] Complete the matrix below and record results per environment. Any unrun cell stays open;
  a successful build does not close a browser, speech or print requirement.
- [ ] Update development verification instructions and each finding's resolution status.
- [ ] Commit: `fix: hide decorative SVG symbols from assistive technology`.

## Final acceptance matrix

| Area | Cases | Pass condition |
| --- | --- | --- |
| Rendering | JS on/off; denied storage; failed bundle; translation 404/invalid JSON/stall | Readable resume and contact fallback; bounded initialization |
| Geometry | 320,375,768,1024,1280 CSS px; each locale; portrait/landscape | No lost content; deliberate wrapping; actual targets >=44×44 |
| Text scale | 200% text-only; 400% zoom; largest practical Safari text setting | Readable single-axis flow, all controls reachable |
| Keyboard | Tab/Shift-Tab; Enter/Space; Escape; skip link | Visible contrasting focus, no clipped or skipped action |
| Screen reader | Safari + VoiceOver on macOS; iOS VoiceOver spot-check | Named controls, no phantom SVG image, announced statuses and disclosure state |
| Themes | System/Light/Dark; live system change; reload; print/restore | Consistent root, preference control, native scheme and theme metadata |
| Localization | en → ru → uk → en; slow/failed/retried load | No company/location loss; translated structural UI/status; correct PDF |
| Clipboard | success, rejection, unavailable API, rapid repeat | Localized status; email remains selectable; no uncaught promise |
| TOEFL | pointer, keyboard, narrow viewport, locales, print | Details discoverable, readable, correctly associated and dismissible |
| Print | A4/Letter; all locales; saved dark preference | Every section/footer present, no scroll-container clipping |
| Regression | URLs, PDFs, generated assets, local and package icons | Existing destinations and both icon mechanisms preserved |

## Plan review checklist

- Every finding HIG-01 through HIG-14 is assigned above.
- P1 defects are addressed by Tasks 1–3 and 5 before optional visual polish.
- Shared selector/state/status contracts are defined once and consumed consistently.
- No new application framework, icon runtime, test framework or generated-source edits are required.
- Work is complete only after evidence closes the findings; source-only risks are not declared fixed
  solely because a CSS rule was added.
