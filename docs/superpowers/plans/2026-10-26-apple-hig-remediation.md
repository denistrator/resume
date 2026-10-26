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
- Build generated files only; never edit `dev/` or `builds/` as source.
- Use four-space indentation and existing JS/SCSS conventions.
- There is no test suite. Use targeted reproductions, builds and documented browser checks;
  do not introduce a framework merely for this plan. Add focused automated regression coverage
  only if a specific state failure warrants it and the project adopts a test runner separately.
- Treat 44×44 CSS pixels as the chosen touch target, not a blanket claim about WCAG AA or native points.
- This plan is proposed work. No implementation task below has been performed by the audit.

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

The appearance select uses class `.appearance-select` and values `system`, `light`, `dark`.
Persist `light` or `dark` in `theme`; System removes that storage key. The resolved root theme
is always `light` or `dark`. This preserves old saved values while restoring system tracking.
The language select uses `.language-select`, values `en`, `ru`, `uk`, and a visible localized label.
Both selects are ordinary native controls, not custom menus.

### Task 1: Make initial rendering resilient

**Files:**
- Modify: `markup/components/before-page-content/language-pre-init.html`
- Modify: `markup/components/header/language-switcher.js`
- Modify: `markup/components/before-page-content/theme-switcher.html`
- Modify: `docs/development.md`, `docs/i18n-pattern.md`

**Consumes:** existing preference keys and static English HTML.
**Produces:** readable HTML independent of storage, script availability or translation latency.

- [ ] Reproduce HIG-01 with three conditions: script disabled, throwing storage, and saved `ru`
  with a translation fetch that remains pending. Record which condition hides the page.
- [ ] Remove the unconditional root visibility rule. Keep `data-lang-ready` as an optional
  initialization marker; do not use it as a condition for reading the resume.
- [ ] Guard every localStorage read/write/remove in the three affected runtime files. Preference
  failure must not prevent applying a language/theme for the current page session.
- [ ] Give translation requests a 5-second AbortController deadline, check `response.ok`, clear
  the timer in `finally`, and keep only one in-flight request. Validate that `en`, `ru`, `uk`
  are objects before treating a response as usable. Missing requested locale means English fallback.
- [ ] Complete initial readiness in `finally`; do not overwrite a saved non-English preference
  when a transient network error forces English for this page view.
- [ ] Preserve the existing supported runtime text/line-break handling. Do not add a second copy
  of the entire translation dataset to the HTML to hide latency.
- [ ] Run `DISABLE_NOTIFIER=1 tars build --min`. Inspect HTML and run the three failure conditions
  again over HTTP. Expected: readable English immediately; no uncaught storage exception;
  startup completes after the request deadline. Rejected/invalid JSON must have the same fallback.
- [ ] Commit this deliverable separately: `fix: keep resume readable when preferences or translations fail`.

Use this storage pattern at each small inline entry point instead of creating a dependency on
an asynchronously loaded global:

```js
let saved = null;
try {
    saved = localStorage.getItem('preferred-lang');
} catch (error) {
    // Preferences are optional; the English resume remains readable.
}
```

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

### Task 3: Fix focus contrast and appearance state

**Files:**
- Modify: `markup/static/scss/vars.scss`
- Modify: `markup/static/scss/common/_global.scss`
- Modify: `markup/components/header/header.html`, `header.scss`, `reading-mode-toggle.js`
- Modify: `markup/components/header/data/data.js`
- Modify: `markup/components/before-page-content/theme-switcher.html`
- Modify: `markup/components/head/head.html`

**Consumes:** existing `theme` key and optional storage behavior from Task 1.
**Produces:** one resolved appearance reflected in controls, CSS and metadata.

- [ ] Change the light focus token to `#92400e` (about 6.8:1 against the current cream surface);
  retain `#fbbf24` for dark focus. Recalculate exact ratios on actual adjacent surfaces rather
  than treating the proposed token as a guarantee in every component.
- [ ] Apply a visible 2px outline with 3px offset to anchors, buttons and selects. Ensure no
  parent clips it. Do not remove the ring on pointer-focusable custom disclosures unless a native
  button with the same ring replaces them.
- [ ] Replace the boolean theme toggle with the labeled `.appearance-select` described above.
  Add translated label “Appearance” / “Оформление” / “Оформлення” and options
  “System” / “Системное” / “Системне”, “Light” / “Светлое” / “Світле”,
  “Dark” / “Тёмное” / “Темне” in header data. Add data-i18n hooks to labels/options.
- [ ] Inline pre-init resolves the stored explicit value, otherwise system media. In the runtime
  script, recompute from the current select on input and from media changes only in System mode.
  Each application updates `data-theme`, `document.documentElement.style.colorScheme`, the select
  and a single theme-color meta value: cream `#fffbeb` or dark `#1c1917`.
- [ ] Remove the two obsolete media-specific theme-color values. Preserve light print rendering
  and restore the resolved preference after print; do not persist the temporary print choice.
- [ ] Reproduce a system-theme change with no stored value. Expected: appearance select stays
  System, root theme changes, and native-control color scheme follows. Explicit Light/Dark
  overrides the media change; selecting System removes the old override and follows the system.
- [ ] Build; inspect focus for every control in both themes, including copy/select/disclosure.
  Verify actual Safari chrome separately and test print restoration.
- [ ] Commit: `fix: synchronize appearance preferences and improve focus contrast`.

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

- [ ] Reproduce company/location loss through en → ru → uk → en before modifying the template.
- [ ] Translate company and location in separate child spans. Keep the comma outside the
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
