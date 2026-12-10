# Google Analytics 4 Implementation Plan

**Goal** — Measure resume page views across GitHub Pages and Cloudflare Pages and compare traffic by hostname.

**Architecture** — Use one GA4 property and one web data stream with the existing shared deployment artifact. Load the Google tag asynchronously after `window.load` during browser idle time. GA4 records the hostname visitors open, while both deployments continue to declare the GitHub Pages URL as canonical.

**Tech stack** — GA4, Google tag (`gtag.js`), Handlebars, TARS, and GitHub Actions.

## 1. Set up the GA4 stream

- [x] In GA4, create a web data stream with `https://denistrator.github.io/resume/` as the website URL. Copy its `G-…` measurement ID from **Admin → Data streams → Web**. Use the same ID on both hosts. [GA4 setup guide](https://support.google.com/analytics/answer/14183469?hl=en)
- [ ] Confirm Enhanced measurement is off in GA4 Admin before rollout to avoid
  additional tracking such as outbound clicks and browser-history page views.

## 2. Capture a performance baseline

- [ ] Record five cold-cache Lighthouse mobile runs for each live URL before shipping. Keep the same browser and throttling settings and save each host's median LCP, CLS, and Total Blocking Time (TBT). Capture a Chrome Performance trace while switching language and theme to establish a baseline for interactions.

## 3. Add a deferred loader to the resume

- [x] Load GA4 automatically from `markup/components/footer/analytics.js` after
  the page load and browser idle. The allowlist matches both production resume
  URLs. Disable Google signals and advertising personalization. The tag sends
  the default page view, with the actual origin and path as its location.
- [x] Build with the existing deployment workflow. The 404 page, local builds and
  preview origins send no analytics. Both production hosts keep the GitHub Pages
  canonical URL.

## 4. Verify performance and collection

- [ ] Before production rollout, compare the baseline and candidate builds in Chrome using a local browser override for the production response and a separate test stream for the candidate. Run Lighthouse and record a Performance trace with collection allowed and with Google requests blocked. Check that the Network panel shows zero analytics requests before `load` and that language switching, theme switching, and the PDF link still work when Google is blocked. Inspect a trace that runs until after the tag executes, since Lighthouse can finish before deferred work begins.
- [ ] Once the change is deployed through the normal workflow, visit the [GitHub Pages resume](https://denistrator.github.io/resume/) and the [Cloudflare Pages resume](https://resume-56q.pages.dev/) in a browser without tracking blockers. Use Tag Assistant to confirm one `page_view` per page load on each host and check that both appear in GA4 Realtime. [Google tag verification](https://developers.google.com/analytics/devguides/collection/ga4/troubleshoot)
- [ ] Repeat the five-run mobile comparison on both live hosts. Treat a repeatable worsening in median LCP, CLS, or TBT beyond baseline run-to-run variation, or a new analytics-related long task overlapping language or theme interaction, as a regression. Disable the loader and recheck if a regression reproduces. Revisit field LCP, CLS, and INP if enough real-user data becomes available.
- [ ] In a GA4 exploration, use **Hostname** as the row dimension and **Views** as the metric. Confirm `denistrator.github.io` and `resume-56q.pages.dev` appear separately once data is processed. Add a **Page location** filter for the two resume URLs if more pages share the stream later. [GA4 dimensions](https://support.google.com/analytics/table/13948007?hl=en-GB)
