# Backlog

## Analytics

- [ ] Set up GA4 page views for the GitHub Pages resume and Cloudflare Pages mirror. Use one web data stream, compare traffic by hostname, and load analytics after the page load. Verify performance against a mobile baseline on both hosts. [Implementation plan](docs/superpowers/plans/2026-12-05-ga4-analytics.md)

## Projects

- [ ] Review the **Job Application Tracker** for a future Independent Full-Stack Project entry. Locate the current source using the historical paths `/vue-test/vue-project` and `/php-api` as leads. Check the stack, implementation, and demo status against the current project. Add a public link only if it is available and approved.
    - Last documented stack was Vue 3, Pinia, Vue Router, Vite, and JavaScript on the frontend, with PHP 8.5, Fat-Free Framework (F3), PDO, and MySQL on the backend.
    - Verify the current repository or local paths, branch, versions, and deployment status. Check registration, session authentication, access control, user-scoped CRUD, archiving and restoration, REST API communication, routing, state, persistence, and service and data mapper layers against the current source before publishing project-specific claims.

## CSS modernization

- [ ] Replace deprecated `clip: rect(...)` with `clip-path: inset(50%)` in the [visually hidden mixin](markup/static/scss/mixins.scss) and [skip link](markup/static/scss/common/_global.scss). Keep the one-pixel box, reset clipping when the skip link receives focus, and verify keyboard navigation and accessible labels.
- [ ] Replace `page-break-inside: avoid` with `break-inside: avoid` in the [print rules](markup/static/scss/common/_global.scss) and remove the redundant `page-break-inside: auto` from the [base section styles](markup/components/sections/sections-item.scss). Compare pagination and extracted text in all three locales.
- [ ] Replace table-based alignment in the [header links](markup/components/header/header.scss) with flexbox and `align-items: center`. Check email control expansion, keyboard focus, and printed contact links.
- [ ] Review the [scrollbar fallbacks](markup/static/scss/common/_browser-ui.scss). Use `scrollbar-color` and `scrollbar-width` where supported and retain WebKit fallbacks where older Safari needs them for theme styling. Verify both themes and account for browser-defined `thin` sizing. [Browser support guidance](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/customize-scrollbar-color-and-thickness)
- [ ] Migrate the [Sass entry points](markup/static/scss/entry/main.scss) from deprecated `@import` to `@use` and `@forward`. Verify shared variables and placeholders, generated sprite styles, and both development and production builds. [Sass migration guidance](https://sass-lang.com/documentation/breaking-changes/import/)
- [ ] Remove the unused clearfix mixin and placeholder and the unused `strip-unit()` helper from [mixins.scss](markup/static/scss/mixins.scss). Confirm there are no remaining references and run the production build.

## JavaScript modernization

- [ ] Guard reads and writes in the [language switcher](markup/components/header/language-switcher.js), following the optional-storage approach in the [theme control](markup/components/header/reading-mode-toggle.js). Verify that language switching, toggle text, and PDF links still update when browser storage is blocked.
- [ ] Harden translation loading in the [language switcher](markup/components/header/language-switcher.js). Check the HTTP response, share an in-flight request, allow retry after failure, and preserve the existing pre-init reveal fallback. Test fast repeated selections and failed or stalled requests under both deployment paths.
- [ ] Render translated text using text nodes and create only the supported line-break elements explicitly. Preserve the localization contract for literal characters, supported `<br>` variants, and translated attributes. Check all three locales against the current rendered text. [Localization guide](docs/i18n-pattern.md)
- [ ] Replace the [TOEFL trigger's simulated button](markup/components/languages/languages.html) with a native `button type="button"` and remove the manual Enter/Space activation in [languages.js](markup/components/languages/languages.js). Preserve the badge appearance, focus, disclosure state, Escape and outside-click behavior, and print output.
- [ ] Handle missing or rejected clipboard writes in the [email copy control](markup/components/header/copy-email.js). Keep the Clipboard API and existing mail link, restore localized labels after feedback, and reset the feedback timer on repeated copies. Test permission denial and successful copying. [Clipboard API reference](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText)
- [ ] Modernize the immutable imports still declared with `var` in the [inline-source](tars/user-tasks/inline-source.js) and [standalone HTML minification](tars/user-tasks/minify-html.js) tasks. Use `const` and verify the production build and standalone task entry point.
