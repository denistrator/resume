# Hebrew localization and RTL implementation plan

- [x] Add `he` to every localized component data leaf, preserving shared defaults, official names, dates, metrics, and the candidate’s stated language skills.
- [x] Extend catalog generation, saved-language startup, language cycling, and PDF filenames. Keep the English initial HTML and apply `lang="he"` and `dir="rtl"` together when Hebrew renders. Restore LTR when switching back.
- [x] Use logical layout and isolate LTR contact details, URLs, date ranges, and technology lists. Check focus and disclosure behavior after mirroring. Follow the [W3C guidance on document direction](https://www.w3.org/International/questions/qa-html-dir).
- [x] Generate a Hebrew PDF from the same print view and include a development download. Preserve the English ATS gate and verify Hebrew text extraction separately.
- [x] Verify the production build, all four locale catalogs and PDF links, Hebrew reload and fallback behavior, RTL layout on mobile and desktop, and the print output. Update project docs with the new locale and verification commands.

Verified locally in Chromium at 320, 390, and 1280px. The production build generated four PDFs,
and the English export scored 100/100 in ResumeATS. The Hebrew PDF has selectable Hebrew text
and five clickable contact links. Text and link bounds were checked against the printed page.
