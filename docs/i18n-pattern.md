# Localization

## Sources and generated output

The site supports `en`, `ru`, `uk`, and `he`. English is rendered into the initial HTML.
The build does not detect a visitor's language and does not emit separate localized pages.
Browser JavaScript applies a stored preference or a language-toggle selection after load.

The source of truth is `markup/components/<folder>/data/data.js`:

```js
const data = {
    header: {
        name: {
            en: 'Denis',
            ru: 'Денис',
            uk: 'Денис',
            he: 'דניס'
        },
        role: {
            en: 'Senior Magento 2 Full-Stack Developer',
            ru: 'Senior Magento 2 Full-stack разработчик',
            uk: 'Senior Magento 2 Full-stack розробник',
            he: 'מפתח Full-Stack בכיר ב־Magento 2'
        }
    }
};
```

These are executable JS declarations consumed by the builder; do not convert them to JSON or
`module.exports` without changing the loaders. The top-level key must match the folder exactly.
For example, `soft-skills/data/data.js` uses `'soft-skills'` as its data root.

`tars/user-tasks/build-translations.js` scans non-underscore component directories, evaluates each
`data/data.js`, expands objects whose only key is `default` into all four languages and extracts
objects whose keys consist solely of supported language codes. Development writes
`dev/translations.json`. Production writes `.build-staging/translations.json` and copies it to
`builds/translations.json`.
Never edit those generated files directly.

The generated schema is language-first, with camelCase component namespaces and numeric object
keys for array positions:

```json
{
    "en": {
        "header": { "name": "Denis" },
        "softSkills": { "title": "Soft Skills" },
        "experience": { "items": { "0": { "title": "Example" } } }
    },
    "ru": {},
    "uk": {},
    "he": {}
}
```

This abbreviated example illustrates paths, not a complete translation file.
The generator only includes truthy values: empty strings are omitted. It does not validate
locale completeness, so supply all four languages for each localized field.
Ordinary scalar values remain mock data and are not automatically runtime translations.
Do not mix `default` and locale keys in one leaf; the shorthand requires `default` to be its sole key.

## Initial Handlebars render

`tars/tasks/html/helpers/handlebars-helpers.js` merges built-in helpers with
`tars/user-tasks/html/helpers/handlebars-helpers.js`.
The custom helpers read generated JSON and default to English:

| Helper | Behavior |
| --- | --- |
| `{{t 'header.name'}}` | Resolves a dotted path for the current build-time language |
| `{{langCode}}` | Returns the helper's current language |
| `{{setLang 'uk'}}` | Changes helper language state within the build process |
| `{{langSelect en='...' default='...'}}` | Chooses a supplied value using that language |

The current page does not call `setLang`; it hardcodes `<html lang="en">`.
Helpers return `Handlebars.SafeString`, including visible `[missing: key]` and
`[missing lang: language]` markers for unresolved translations.
Some list templates render `.en` fields directly and use triple braces for text containing markup.
Those paths consume mock data rather than the `t` helper.

Pair initial output with runtime keys:

```handlebars
<span data-i18n="header.name">{{t 'header.name'}}</span>
<button data-i18n-attr="aria-label:header.langAria" aria-label="{{t 'header.langAria'}}">
    <span>en</span>
</button>
```

`data-i18n-attr` supports semicolon-separated `attribute:key` pairs. Array items use dotted
numeric positions such as `experience.items.0.title`; templates derive these with `{{@index}}`.
If array structure changes, keep nested/parent indices aligned with the generated JSON.

## Browser initialization and switching

1. `before-page-content/language-pre-init.html` hides the root only when it has the `js` class
   and lacks `data-lang-ready`. JavaScript-disabled pages remain visible.
2. It reads localStorage key `preferred-lang` inside try/catch. Missing, English or unsupported
   values, and storage errors, immediately set `data-lang-ready`. Saved `ru`, `uk`, and `he` values are
   passed through `data-pending-lang`, with a five-second inline timer that sets readiness if
   startup stalls. This fallback also works when the main bundle fails to load.
3. `header/language-switcher.js` initializes from that pending value.
   Valid saved non-English values trigger a fetch of relative `translations.json`.
4. The script caches the parsed catalog for the page session, applies a supported
   saved language if available, then reveals the page. A failed fetch normally reveals English.
5. The header globe icon exposes a native select below `30rem` and a keyboard-operable
   dropdown from `30rem` up. Both select a language directly without navigating or changing
   the URL. Their options come from `header.languageOptions`.

Applying a language updates `[data-i18n]` text, declared attributes, the root `lang` and `dir`,
the picker selection and the download link marked with `data-resume-pdf-base`. Explicit
choices also update `preferred-lang`.
The relative PDF path uses the template-provided base and a validated language suffix.
The four source PDFs must therefore stay available with the expected suffixes.

Hebrew sets `dir="rtl"` on the root after its catalog is applied. The English fallback and other
locales use `dir="ltr"`. Keep the reading and tab order in the DOM and use logical CSS
properties for placement. Isolate URLs, phone numbers, and the Latin technology subtitle so
punctuation stays with the intended text. Let mixed-direction skill labels and localized dates
choose their own direction with `dir="auto"`. Verify the layout in screen and print media.
Print keeps the page content RTL inside an LTR pagination box to avoid clipping at reduced
scales in Chromium.
[W3C guidance on document direction](https://www.w3.org/International/questions/qa-html-dir)

The runtime reads string values from own catalog properties. It writes text and
template-declared attributes directly and creates DOM line breaks for bare `<br>`
variants. Other markup in catalog text is displayed literally. Template authors
control the attribute targets. Use `{{t key plain=true}}` for picker titles,
attribute values and plain labels so Handlebars escapes the initial render.
Existing `SafeString` and triple-brace rich text paths trust repository input.

## Editing and verification

Update component data and the matching template hooks together. Keep locale ordering and key
casing consistent; use `softSkills`/`hardSkills` for runtime namespaces, even though the data
roots are `'soft-skills'`/`'hard-skills'`.
Run `tars build --min`, inspect generated JSON and HTML, and exercise all language choices,
including reloads with saved preferences, metadata/ARIA attributes and PDF links.

The helper caches JSON once per Node process. Watchers regenerate JSON and recompile templates,
but do not invalidate that cache, so initial helper-rendered strings can stay stale until restart.
Runtime switching uses the newly generated file after a page reload.
The inline fallback bounds hidden content to five seconds for saved non-English preferences,
even if the bundle or control fails. The runtime shares one in-flight translation request
and aborts it after five seconds. While loading, the native select shows the requested
language, so a visitor can change or cancel their selection. The page, desktop checked
state and PDF link change only when a language applies. If the latest explicit request
fails, the select returns to the applied language and a visible status announces that
the visitor can retry. An automatic fallback preserves the saved preference. An explicit
selection saves the applied language even when it was already displayed. Preference
writes are optional when storage is unavailable.
See [operations](operations.md).
