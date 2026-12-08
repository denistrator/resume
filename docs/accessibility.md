# Accessibility and contrast policy

This project **always targets WCAG 2.2 AAA contrast**. The policy applies to both themes,
all locales, and settled authored normal, hover, focus, selected, feedback and print states.
Per the user’s decision, intermediate theme-transition frames are outside the contrast target.
It is a design/verification requirement, not a claim that the whole site is AAA-conformant.
The HIG audit tracks separate keyboard, semantics, reflow and other accessibility work.

## Required thresholds

| Content | Target | Reference |
| --- | --- | --- |
| Normal text and images of text | At least 7:1 | WCAG 1.4.6, AAA |
| Large text | At least 4.5:1; prefer 7:1 when practical | WCAG 1.4.6, AAA |
| Authored focus indicator | Area at least a 2 CSS-pixel perimeter, with at least 3:1 change between focused/unfocused pixels | WCAG 2.4.13, AAA |
| Meaningful icons, component/state cues | At least 3:1 against adjacent colors | WCAG 1.4.11; AAA does not introduce a separate 7:1 non-text requirement |

Large text means at least 24 CSS pixels regular, or approximately 18.67 CSS pixels bold.
Normal UI labels, captions, dates and feedback are not exempt because they are secondary.
Use unrounded ratios to decide passes. Account for alpha, inherited opacity and the actual
background, including hover/badge overlays. Decorative separators and logos have standard
exceptions; do not apply them to meaningful action labels or status messages.

Sources: [W3C contrast enhanced](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html),
[focus appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html),
[non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

## Implementation

Theme colors live in `markup/static/scss/vars.scss`. The current palette targets at least 7:1
for all authored text, including headings, and uses a stronger 7:1 project focus-color target.
Theme colors transition over 200ms with easing; `prefers-reduced-motion: reduce` disables
these transitions. Intermediate foreground/background pairs can fall below the settled-state
contrast target; the user explicitly accepts this and excludes transition frames from verification.
The palette checks below verify settled states. Hover width
effects retain their separate reduced-motion handling.

Links/buttons use 2px outlines with a 3px offset; header links override the offset to -2px.
The TOEFL disclosure uses 2px with a 2px offset. The current 40×40px appearance button has
a 2px inset ring: even before rounded corners its area is 304px², below the 320px² reference
for a 2px perimeter. Earlier 3px container-outline measurements do not describe this layout.

The icon-only System → Light → Dark cycling button shows the current preference’s Phosphor
icon. Its translated purpose, current preference and next-action text stay visually hidden
and form the accessible name. It is controlled in
`markup/components/header/reading-mode-toggle.js`. The pre-render partial
`before-page-content/theme-switcher.html` resolves valid saved light/dark values or the system preference through one function,
with guarded storage reads, and reuses that function for system changes. Runtime logic initializes the button, guards storage, handles native
activation and system changes, synchronizes `color-scheme` and theme-color metadata, and
restores appearance after temporary light printing. Both phases guard storage access. The three-state button does not use `aria-pressed`.

## Verification

Run both commands when changing colors, opacity, states or themes:

```bash
tars run check-contrast
DISABLE_NOTIFIER=1 tars build --min
```

`check:contrast` performs 29 token/state checks. It reads the SCSS theme tokens and tests base
text, links, hover/badge text, skip text, focus color, control borders, scrollbar thumbs and
printed language levels. It accounts for the page's 98% surface over both background-gradient
endpoints. Its alpha values describe the current component CSS; update the checker if those
surfaces or opacities change. It is a focused regression guard, not a browser-wide accessibility
scanner or a full AAA certification. The contact copy icon and success checkmark reuse the
tested theme tokens. The checker does not measure focus geometry or intermediate transition frames.

Also inspect computed rendered colors, both themes and every authored state. Check outline
geometry and clipping with keyboard navigation. Test changed surfaces in all locales and
relevant widths, including keyboard activation, errors and print.
Safari chrome, operating-system contrast settings, VoiceOver and full print output require
separate verification where relevant.

## Task 3 measurements (2026-10-26)

These are conservative token-check minima including the gradient endpoint backdrops:

| Pair/state | Light | Dark |
| --- | --- | --- |
| Primary text | 16.47:1 | 15.25:1 |
| Secondary text | 10.39:1 | 11.40:1 |
| Muted text | 9.67:1 | 8.10:1 |
| Link text | 8.17:1 | 10.17:1 |
| Badge text | 7.38:1 | 7.84:1 |
| Badge hover text | 8.02:1 | 7.39:1 |
| Focus color (base/header hover) | 9.09:1 | 9.98:1 |
| Meaningful control border | 4.52:1 | 7.06:1 |

## Latest recheck (2026-10-26)

- Minified production build: passed; 29 token/state checks: passed.
- Eight scratch VM checks: passed for pre-render/runtime initialization, cycle order and storage,
  both system listeners, invalid preference, blocked storage, System print/restore and explicit
  Dark print/restore. These checks live outside the repository and are not an adopted test suite.
- Browser: all nine locale/preference combinations at 320px fit inside the viewport. Theme,
  visible icon state, native scheme and metadata agree. Explicit Dark survives reload.
- Settled rendered text sample: 130 visible text-bearing elements per theme, minima about
  7.54:1 light and 8.12:1 dark, no values below 7:1. This excludes pseudo-elements/hidden text
  and does not certify all states.
- **Fail — feedback:** `#22c55e` copy checkmark is about 2.15:1 against the conservative light
  page surface. It fails even the 3:1 meaningful-symbol threshold. The half-opacity clipboard
  icon itself measures about 3.31:1 light / 4.75:1 dark; opacity alone is not the failing state.
- **Fail — focus area:** current 40×40px button's 2px inset outline has at most 304px² area,
  below the 320px² reference. Clickable button is 40×40px; the surrounding 46×46px item is
  not itself the button. Target-size remediation remains in stashed Task 2.
- **Fail — transition:** sampled 13px language-level text `rgb(129,124,120)` over the dark
  page surface is about 4.24:1 (slightly lower when composited over the gradient endpoint),
  below 7:1. This is a rendered intermediate sample, not an estimate of the minimum frame.
- Safari chrome, real print output and assistive-technology checks remain open.

Disposition after user review: Task 3 is complete for the agreed appearance/palette scope.
Copy-feedback contrast and header focus area are moved to Task 1 follow-up work. Transition
frames are explicitly excluded from the contrast target. The icon-only UI, color transitions
and user’s header CSS remain as requested. Platform verification remains recorded separately.
