# Operations and limitations

## Deployment

`.github/workflows/deploy.yml` runs on pushes to `master` and manual dispatch.
Despite its GitHub Pages title, the single deploy job publishes to both Cloudflare Pages and
GitHub Pages, in sequence:

1. Check out the repository and set up Node 22.19 or later.
2. Install local dependencies with `npm ci`.
3. Install headless Chromium and global TARS-CLI.
4. Run `node tars/run-task.js build --min`, then `npm run check:lighthouse`. Both the
   [ResumeATS gate](development.md#resumeats-gate) and the
   [Lighthouse gate](development.md#lighthouse-release-gate) must pass before either deployment.
5. Deploy `builds/` through `cloudflare/wrangler-action@v4`.
6. Configure GitHub Pages, upload `builds/` and deploy the uploaded artifact.

The CI mediator runs the same TARS build task through Gulp and passes its exit status back
to the workflow. Use the TARS CLI for local development.

Cloudflare requires repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`,
and variable `CLOUDFLARE_PROJECT_NAME`. GitHub deployment uses the workflow's token, Pages
permissions and `github-pages` environment. No credential values belong in the repository.
The `pages` concurrency group cancels older in-progress runs.
A Cloudflare-step failure prevents the later GitHub Pages steps; the two publications are not
transactional. Do not infer live deployment success from a local build.

## Public-repository gate

`tars/user-tasks/check-public-repository.js` calls
`tars/user-tasks/helpers/public-repository-checker.js`. Production `main:build` runs this after
its staging build and before creating production output. It can also run independently:

```bash
tars run check-public-repository
```

The checker enumerates Git index entries and reads their indexed blobs with Git commands.
It detects selected forbidden paths (environment/credential files, keys/certificates, dependency
and IDE/worktree/output directories, database dumps), unmerged index entries and selected token
or credential-assignment patterns. Binary-content inspection is skipped, but path rules still apply.
Messages include paths and rule names rather than matched credential values.

This is a heuristic check of indexed content. It does not scan Git history, unstaged edits,
untracked files, generated deployment output, dependency vulnerabilities or arbitrary secret
formats. Passing it is not a security audit. Intentional edits must be staged by the contributor's
normal workflow before this gate can assess them; do not stage unrelated files or bypass findings.

## Observed maintenance risks

These notes track current maintenance risks and remaining checks, not claims of exploited
vulnerabilities. Implemented UI mitigations are recorded in the HIG audit resolution log.

| Area | Evidence and implication |
| --- | --- |
| Dependency reproducibility | Local dependencies are locked, but CI installs unpinned global TARS-CLI. Its toolchain packages are outside the local lockfile and may change independently. |
| Build error propagation | Translation generation catches errors and calls `done()` without an error; several stream tasks report errors through plumber/notifier and may continue. Inspect logs and artifacts, not only exit status. |
| Translation hot reload | The Handlebars helper caches JSON at module scope; watchers regenerate the file without invalidating that cache. Fresh one-shot builds avoid that stale process state. |
| Initial visibility | The head rule hides only `.js` pages until `data-lang-ready`. Pre-init catches storage errors and reveals immediately. Saved Russian, Ukrainian, and Hebrew preferences have an independent five-second reveal fallback. The runtime aborts translation requests after five seconds, and preference writes are optional if storage is unavailable. |
| Translation consistency | Extraction omits falsy values and has no completeness/schema validation. Missing values can leave previous-language DOM text; array reordering requires matching index keys. |
| Employment translation hooks | Five date attribute paths reference scalar dates absent from generated translations. Runtime skips those updates and keeps the initial datetime values. Company and location now use separate translation hooks, preserving both when switching languages. |
| HTML handling | Build helpers return trusted HTML; runtime sanitization permits only line breaks. Markup can differ between initial rendering and switched content. Data files themselves execute during builds. |
| Clipboard feedback | Copy-email has no rejection handler and resets feedback to hardcoded English. Its button also has `tabindex="-1"`, so ordinary Tab navigation skips it. |
| Appearance state | The pre-render partial applies the stored/system theme; `reading-mode-toggle.js` owns runtime appearance selection, native color-scheme, metadata and print restoration. Both phases guard storage; invalid saved values fall back to System. Safari chrome and real print output still need platform-specific checks. |
| Task 3 accessibility recheck | Settled palette/runtime checks pass, but light copy feedback (~2.15:1), the 2px inset header focus area and intermediate theme-transition text (~4.24:1 sampled) fail current targets. See [accessibility policy and recheck](accessibility.md#latest-recheck-2026-10-26). The user moved feedback/focus fixes to Task 1 and excluded transition frames from contrast scope; Task 3 is complete for the agreed scope. |
| PDF drift | Production generates downloads from the staged page and checks the fresh English PDF. Development builds still copy the source PDF assets. |
| Custom task paths | `inline-source` uses `./builds`; review it when enabling build versioning or changing output paths. |
| Verification coverage | The production build checks the staged English PDF in Chromium. It does not verify general site interactions, accessibility, print layout or cross-browser correctness. |

Prioritize build error propagation and reliable visibility/language initialization when doing
future reliability work. Any behavioral fix should include verification for the affected failure
case. Toolchain modernization and replacement of upstream documentation are separate scoped work.

## Verification recorded for this documentation review

On 2026-10-26, `DISABLE_NOTIFIER=1 tars build --min` completed with exit code 0 using
Node 22.20.0. The public-repository check passed. The log contained Node deprecation warnings
for `fs.Stats` and `util._extend`, with no reported task errors.
Generated HTML contained embedded CSS, no unresolved template/translation markers, and
referenced existing local assets. All three language PDFs were present.

An inspection of 129 distinct runtime translation paths found 124 available in all three
languages. The five absent paths are `employment.items.0.startDate`,
`employment.items.1.startDate`, `employment.items.1.endDate`,
`employment.items.2.startDate` and `employment.items.2.endDate`; they are the scalar-date hooks
described above. No interactive browser or print verification was performed for this
documentation-only change.

## Google Analytics

Both production hosts use the **Resume website** Web stream in one GA4 property.
The stream URL is `https://denistrator.github.io/resume/`. Find the measurement ID
under **Admin → Data streams → Resume website**. The main bundle includes the
loader from `markup/components/footer/analytics.js`. It loads the Google tag
after page load during browser idle on the two exact production resume URLs.
Short visits can end before the tag loads. The loader uses the actual origin and
path as the page location and disables Google signals and ad personalization.
Local builds, preview deployments and 404 pages load no tag.
[GA4 setup guide](https://support.google.com/analytics/answer/14183469?hl=en)

In the stream's **Enhanced measurement** settings, Page views, Scrolls, Outbound
clicks and File downloads are enabled. Site search, Form interactions and Video
engagement are off. **Page views → Show advanced settings → Page changes based
on browser history events** is off.

After changing the loader or stream, connect Tag Assistant to each production
resume URL separately. Verify one `page_view` per load, the same measurement ID,
and the expected hostname in the page location. Check that GA4 receives the
events in Realtime. For processed totals by host, open **Explore → Free form**.
Import **Hostname** (**Имя хоста**) under **Variables → Dimensions** and add it
to **Rows**. Import **Views** under **Metrics** and add it to **Values**. Choose
a date range with visits to both hosts. Add a **Page location** filter if the
stream later covers more pages.
[Tag verification](https://developers.google.com/analytics/devguides/collection/ga4/troubleshoot) ·
[GA4 Explore guide](https://support.google.com/analytics/answer/7579450)

The [Lighthouse release gate](development.md#lighthouse-release-gate) runs on
loopback, where the Google tag stays inactive. When changing analytics, compare
production Chrome Performance traces with Google requests allowed and blocked.
Record through deferred tag execution, check for analytics-related long tasks,
and verify language switching, theme switching and PDF links with the tag blocked.

The rollout was verified in December 2026. Tag Assistant showed a page view
from each production host, the processed exploration showed both hostnames
separately, and Denis confirmed the live performance check passed.
