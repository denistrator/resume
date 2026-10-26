# Apple HIG audit of the generated resume

Date: 2026-10-26. Source revision: `1138e0c`.
Target: `builds/index.html`, rebuilt with `DISABLE_NOTIFIER=1 tars build --min`.
Build SHA-256: `f26777f39769a0a5ecdbbf01409b4dfffa9761525fb1798487b85171b795352a`.
The build completed successfully, including the public-repository check; only the previously
observed Node deprecation warnings were reported. This review changes documentation only.

[Remediation plan](../superpowers/plans/2026-10-26-apple-hig-remediation.md).

## Scope and interpretation

Reviewed the rendered build over a local HTTP server, its accessibility tree and DOM geometry,
all three language states, light/dark rendering, TOEFL opening/Escape behavior, source templates,
SCSS, initialization scripts and generated translations. Small Node VM reproductions exercised
storage failure, a stalled translation request and a system appearance change.

Browser measurements used actual CSS viewport dimensions reported by `innerWidth`/`innerHeight`,
not screenshot pixels: 1280×720, 768×1024 and 320×640. The preview environment reported a
1.1 device pixel ratio during responsive checks. A viewport override was adjusted accordingly.
Both themes were visually inspected. The Ukrainian/Russian/English cycle was exercised at
320px. This is an in-app browser review, not a Safari or physical-iPhone certification.

Not performed: VoiceOver speech testing, real touch input, 200% text-only enlargement,
400% browser zoom, live system appearance switching, clipboard permission-denial testing,
JavaScript-disabled browser navigation, PDF pagination or operating-system print preview.
Relevant gaps below are explicitly identified rather than presented as reproduced failures.

Apple HIG primarily addresses native interfaces. Here it informs hierarchy, clarity, input,
feedback and adaptability; it does not require a website to imitate a native app or use SF Symbols,
Liquid Glass or a particular palette. A 44px web hit area is this plan's practical touch target,
not a claim that CSS pixels equal Apple's points. A 40px button alone is not a WCAG AA failure:
WCAG 2.2's minimum target-size criterion is 24 CSS pixels with exceptions.

Severity: P1 = substantial access/content failure; P2 = usability or accessibility improvement;
P3 = optional polish. Evidence: **confirmed** includes rendered or deterministic source evidence;
**recommendation** is a design judgment; **validation gap** needs a specific additional test.

## Resolution log

2026-10-26 — **HIG-01 resolved using the user-approved approach on master.** The original
findings below remain as the review baseline. The visibility rule now applies only to `.js`
roots; pre-init catches storage errors and immediately sets `data-lang-ready`. Valid saved
Russian/Ukrainian preferences start an independent five-second inline reveal timer, protecting
against stalled translations and missing bundles while preserving the initial anti-flash behavior.
Late translations can still apply; runtime storage guards and request cancellation were not
part of this agreed change. Tasks 2–7 remain open.

Evidence: production build passed; six preference/error/watchdog probes passed. HTTP browser
checks confirmed no-JavaScript visibility, immediate reveal on throwing storage, normal en/ru
startup and readable English after six seconds with a translation response deliberately delayed
45 seconds. User source changes were retained. Browser scheduling can delay timers in inactive tabs.

2026-10-26 — **Task 3 complete for the user-agreed scope.** All future contrast work
must use the [AAA policy](../accessibility.md). Settled palette checks (29) and current
pre-render/runtime checks (8) pass. The icon-only System/Light/Dark button uses
`header/reading-mode-toggle.js`; pre-render resolution stays in `theme-switcher.html`.
All nine locale/preference combinations fit at 320px; explicit preference persists after reload.
A settled browser sample of 130 visible text-bearing elements per theme has minima about
7.54:1 light / 8.12:1 dark, with no ratios below 7:1 in that sample.

The current user-edited stylesheet has a green copy checkmark at about 2.15:1 in light mode
and a 40×40px header button with a 2px inset focus ring (at most 304px² vs the 320px² reference).
Intermediate 13px text during a retained color transition sampled about 4.24:1 against the
dark page surface. The remaining HIG-03 feedback/focus work is tracked under Task 1; HIG-11 runtime behavior passes the checked
cases. Safari chrome, actual print and assistive-technology verification remain open.
After reviewing these results, the user moved the copy-checkmark and header-focus issues to
Task 1 follow-ups and explicitly excluded transition frames from contrast requirements.
Task 3 is accepted as complete; Task 2 remains stashed. Details and coverage limits are in
the [latest recheck](../accessibility.md#latest-recheck-2026-10-26).
The original findings below remain historical baseline evidence.

## Findings

### HIG-01 — P1 — Page visibility depends on successful JavaScript initialization

**Evidence: confirmed, source + isolated-script reproduction.**
`markup/components/before-page-content/language-pre-init.html:1` hides the entire root unless
`data-lang-ready` exists. Its storage read at line 11 is unguarded. With JavaScript disabled,
no code removes the hiding condition. A throwing localStorage mock reproduced an exception
before readiness; the language switcher's own unguarded storage read can also prevent recovery.
A saved non-English preference plus a request that never settles leaves readiness pending;
there is no fetch deadline. A rejected request normally falls back to English, which is useful.

**Impact:** a complete pre-rendered resume can become an empty screen under restricted storage,
script failure or a stalled translation request. This defeats access to all contact information.
**Fix:** keep English readable by default; make preferences optional, bound translation startup,
and reveal in `finally`. Test no JS, blocked storage, missing bundle, offline and stalled fetch.
**Basis:** [Apple accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility).

### HIG-02 — P1 — Copy-email action is clipped and removed from the Tab sequence

**Evidence: confirmed, DOM geometry + source.**
`markup/components/header/header.html:15` assigns `tabindex="-1"` to the copy button.
`markup/components/header/header.scss:71` clips the compound email item; expansion is only on
hover above 768px. At 320px the item spanned x≈17.4–63.4, while the copy button was at
x≈242.2–270.2. Its real action is outside the clipped area. Desktop hover can reveal it;
keyboard focus does not expand the item. The button exists in the AX tree, which does not
establish that it is reachable by ordinary Tab navigation or mobile touch.

**Fix:** make email and copy independent, visible controls; remove the negative tabindex;
replace hover-only expansion with a stable layout. Preserve the mailto action.
**Basis:** [Apple accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility).

### HIG-03 — P1 — Light-theme focus indicator has insufficient contrast

**Evidence: confirmed, source-token calculation + rendered theme inspection.**
`markup/static/scss/vars.scss:14` sets focus to `#fbbf24` against `#fffbeb`, approximately
**1.61:1**. `markup/static/scss/common/_global.scss:80` and the TOEFL trigger use that color.
The dark-theme pair is approximately 10.48:1. The light focus indicator needs a darker token
or a two-color treatment that stays distinct on its adjacent backgrounds.

**Updated target:** WCAG AAA contrast and focus appearance, as defined in the project policy.
The baseline muted light text was about 4.63:1, which does not meet the required 7:1 for normal text.
**Basis:** [Apple accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility),
[W3C non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

### HIG-04 — P2 — Clipboard feedback has no failure path or reliable announcement

**Evidence: confirmed, source.** `markup/components/header/copy-email.js:11` assumes Clipboard API
availability and success, has no rejection handling, and changes an aria-label to English before
resetting it to English after two seconds. There is no status/live region. With a non-English
page, those labels cease to match the selected locale. A label mutation alone is not a reliable
announcement of a completed action. Permission denial was not exercised in the browser.

**Fix:** add localized success/failure text in a persistent polite status region, feature-detect
the API, handle rejection and keep the email selectable as a fallback. Avoid temporary control
renaming; use one timer if repeated activation needs transient visual feedback.
**Basis:** [Apple writing](https://developer.apple.com/design/human-interface-guidelines/writing).

### HIG-05 — P2 — Controls undershoot a comfortable touch target

**Evidence: confirmed measurements; HIG-derived improvement.**
`markup/components/header/header.scss:119` produces 40×40 action content; parent borders make
the boxes look about 46×46, but decorative borders are not themselves the link/button hit area.
The copy button measures 28×40 before clipping. The TOEFL trigger measures approximately
163.9×23.8 at `markup/components/languages/languages.scss:26`.

**Fix:** make important actual targets at least 44×44 CSS pixels, with deliberate spacing;
include the copy and disclosure controls. This is a comfort target, not a blanket WCAG failure.
**Basis:** [Apple buttons](https://developer.apple.com/design/human-interface-guidelines/buttons),
[W3C target-size minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).

### HIG-06 — P2 — Action meaning and hierarchy are hidden behind equal icon boxes

**Evidence: recommendation supported by rendering/source.** Nine header items have comparable
visual weight. Most labels are permanently visually hidden at
`markup/components/header/header.scss:113`; there are no visible alternatives for unfamiliar
symbols. The location is a noninteractive span in the same box style and is clipped until hover;
on narrow screens a pin alone communicates little about location/remote availability.
The PDF action competes with four profile links and two preferences. Hover expansion can
reflow siblings, and there is no matching focus-within treatment.

**Fix:** group contact/download actions, profile links and preferences; make email/PDF and location
readable, show concise labels where space permits and expose useful labels to keyboard/touch.
Keep every existing profile URL; do not turn noninteractive location text into a fake button.
**Basis:** [Apple buttons](https://developer.apple.com/design/human-interface-guidelines/buttons),
[Apple layout](https://developer.apple.com/design/human-interface-guidelines/layout).

### HIG-07 — P2 — Mobile reading order delays the core professional story

**Evidence: recommendation with measured cost.**
`markup/components/sections/sections.html:1` renders languages, the full hard-skills list and
employment before experience, achievements and soft skills. At 320×640, work experience began
at document y≈2186px in English. This is several screen lengths after the initial header.
The default ordering makes the reader traverse a tool inventory before reaching experience.

**Fix:** adopt a deliberate content order, recommended as experience → employment → achievements
→ hard skills → languages → soft skills. Keep DOM and visual reading order coherent; use a grid
for wider layouts rather than CSS reordering that contradicts the accessibility tree.
This order is a product recommendation, not a mandatory Apple rule.
**Basis:** [Apple layout](https://developer.apple.com/design/human-interface-guidelines/layout).

### HIG-08 — P2 — Small fixed typography and a rigid tablet split need text-scale validation

**Evidence: source/measurements + validation gap, not a proven zoom failure.**
`markup/components/sections/sections-item.scss:53` uses 13px section descriptions;
`markup/components/languages/languages.scss:144` uses 11px dates and 12px chart rows.
Body descriptions are 15px. `markup/static/scss/common/_typography.scss:24` sets a 16px base,
and many descendants use fixed pixel sizes. At 768px the sidebar remains 290px; its measured
scrollWidth was 305px, while the main content retained a relatively narrow text column.
The desktop wrapper also hides horizontal overflow.

**Fix:** establish rem-based body/caption/heading tokens, use a comfortable body size and line
measure, allow flex/grid children to shrink and stack based on available content width.
Verify text-only 200%, browser zoom 400%, and all locale strings before claiming reflow compliance.
Native Dynamic Type sizes in points must not be copied into CSS as a conformance rule.
**Basis:** [Apple typography](https://developer.apple.com/design/human-interface-guidelines/typography),
[Apple layout](https://developer.apple.com/design/human-interface-guidelines/layout).

### HIG-09 — P2 — Language control cycles implicitly and provides no loading/error state

**Evidence: confirmed source behavior + browser cycle.**
`markup/components/header/language-switcher.js:136` cycles en → ru → uk with a button named only
“Switch language.” The next language and available choices are not exposed. The first request
has no pending state, duplicate-request guard, HTTP-status check or user-facing retry/error.
A rejected request logs to console and leaves the selection unchanged; a stalled one can affect
initial readiness (HIG-01). The browser cycle itself works in all three languages.

**Fix:** use a labeled native language select with explicit self-names and keep the current
choice until loading succeeds. Disable only that control while pending, announce failure and
allow retry. Preserve `preferred-lang`, root `lang` and language-matched PDF links.
**Basis:** [Apple writing](https://developer.apple.com/design/human-interface-guidelines/writing),
[Apple accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility).

### HIG-10 — P1 — Changing language deletes employment location information

**Evidence: reproduced in the browser.**
`markup/components/employment/employment.html:18` applies the company-only translation hook to
a parent initially containing company plus location. “StudioRaz, Israel” becomes “StudioRaz”
in Russian, Ukrainian and after returning to English. Thus a locale change loses actual content.
The skip-link text and navigation label also remain English on Russian/Ukrainian pages at
`markup/pages/index.html:12` and `markup/components/header/header.html:8`.

**Fix:** localize company/location in separate spans and localize structural navigation text.
Remove the five nonexistent date-translation hooks or add real source entries; ISO years do not
need language-specific datetime mutation. Verify repeated locale round trips, not only first load.
**Basis:** [Apple layout](https://developer.apple.com/design/human-interface-guidelines/layout),
[Apple writing](https://developer.apple.com/design/human-interface-guidelines/writing).

### HIG-11 — P2 — Appearance preference, ARIA state and browser metadata can disagree

**Evidence: deterministic script reproduction + source/DOM.**
`markup/components/before-page-content/theme-switcher.html:9` updates `data-theme` on system
changes, but `markup/components/header/reading-mode-toggle.js:9` initializes aria-pressed only once and updates it
on clicks. A simulated light → system-dark change reproduced root dark with aria-pressed false.
After any explicit click, there is no UI to return to system appearance. Root computed
color-scheme is `normal`; the head metadata advertises both schemes independent of the explicit
site choice. `markup/components/head/head.html:6` uses old `#f0eef1`/`#0a0a0a` theme-color values,
while actual surfaces are `#fffbeb`/`#1c1917`.

**Fix:** provide System/Light/Dark appearance choices, synchronize a single resolved state,
CSS `color-scheme` and theme-color, and guard preference storage. Preserve the user's ability
to choose an explicit web theme. Actual Safari browser-chrome behavior still needs checking.
**Basis:** [Apple Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode).

### HIG-12 — P2 — TOEFL detail behaves as a disclosure but is marked as a tooltip

**Evidence: confirmed markup + rendered attributes.**
`markup/components/languages/languages.html:18` uses a span with button role; a separate detail
panel has tooltip role and no ID relationship to the trigger. aria-expanded and Escape behavior
work, but no aria-controls/aria-describedby relationship identifies the details. Missing
aria-controls alone is not a WCAG failure; the deeper issue is the mismatch between a clicked
persistent detail panel and tooltip semantics. The badge text does not say it opens TOEFL details.

**Fix:** use a native disclosure button and named detail region with a stable ID, explicit
aria-controls/expanded state, a helpful localized label and predictable dismissal.
Preserve numeric scores alongside bars. Native Enter/Space behavior avoids duplicate handlers.
**Basis:** [Apple accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility),
[W3C disclosure pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/).

### HIG-13 — P2 — Local sprite adds a meaningless image to the accessibility tree

**Evidence: observed AX tree + source.** A generic image appears before the heading.
`tars/tasks/images/helpers/svg-symbols.svg:1` visually clips the root sprite but does not hide it
from assistive technology; the standard `Icon` helper in
`tars/tasks/html/helpers/handlebars-helpers.js:221` also omits decorative SVG semantics.
The newer Phosphor helper already sets aria-hidden/focusable appropriately.

**Fix:** mark the sprite root and decorative local icon instances aria-hidden=true and
focusable=false. Keep meaningful link names on the parent; verify with actual VoiceOver.
**Basis:** [Apple accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility).

### HIG-14 — P2 — Print rules have conflicting behavior that needs output validation

**Evidence: source conflict + validation gap.**
The desktop wrapper in `markup/static/scss/common/_layout.scss:3` remains absolutely positioned
with vertical scrolling whenever the print viewport matches min-width:768px; the print override
in `markup/static/scss/common/_global.scss:92` clears only background/shadow, not position/overflow/height.
`markup/components/languages/languages.html:22` marks TOEFL details no-print although `markup/components/languages/languages.scss:72` tries to show them
in print. The common section break rule is also overridden later by section-level rules.
No claim is made that an actual PDF is truncated; print preview was not run.

**Fix:** explicitly return the wrapper and section layout to print document flow, resolve whether
TOEFL details should print (recommended: show scores), and validate every page, locale and footer
in A4/Letter output. Downloaded source PDFs remain a separately maintained artifact.
**Basis:** [Apple layout](https://developer.apple.com/design/human-interface-guidelines/layout) applied
to preserving readable content across output contexts; print pagination is a web-specific concern.

## What already works

- Static pre-rendered content, system font stack and semantic heading levels.
- Skip link and visible-focus styles exist; they need contrast/locale improvements, not replacement.
- All profile links have descriptive accessible names and safe new-tab attributes.
- The Phosphor/local-symbol split works without shipping a browser icon library.
- Baseline primary text contrast was strong, but muted text was approximately 4.63:1 light,
  7.27:1 dark; the light value required improvement for the now-mandatory AAA target. The 2.32:1 light border is not automatically a failure when the icon identifies a control.
- No viewport setting disables zoom. Header and tooltip include reduced-motion rules; remaining
  short fades were not treated as a proven motion defect.
- Language switching updates page title, root language and PDF suffix; TOEFL opens and closes
  with Escape and fits the measured 320px viewport when expanded.

## Priorities and limits

Implement HIG-01/02/03/10 first. Then improve controls, appearance, localization feedback and
reading order. Finish disclosure semantics, icons and print. Avoid a blanket visual redesign:
rounded corners, a different icon family or copying Apple's palette would not fix these issues.

This is a targeted HIG-informed review, not a WCAG conformance certificate. The remediation plan
requires Safari, VoiceOver, enlarged-text and print evidence before closing the corresponding gaps.
