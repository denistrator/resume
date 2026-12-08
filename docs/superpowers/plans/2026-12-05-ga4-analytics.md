# Google Analytics 4 Implementation Plan

**Goal** — Measure resume page views across GitHub Pages and Cloudflare Pages and compare traffic by hostname.

**Architecture** — Use one GA4 property and one web data stream with the existing shared deployment artifact. Load the Google tag asynchronously after `window.load` during browser idle time, once analytics collection is allowed. GA4 records the hostname visitors open, while both deployments continue to declare the GitHub Pages URL as canonical.

**Tech stack** — GA4, Google tag (`gtag.js`), Handlebars, TARS, and GitHub Actions.

## 1. Set up the GA4 stream

- [ ] In GA4, create a web data stream with `https://denistrator.github.io/resume/` as the website URL. Copy its `G-…` measurement ID from **Admin → Data streams → Web**. Use the same ID on both hosts. [GA4 setup guide](https://support.google.com/analytics/answer/14183469?hl=en)
- [ ] Start with page views. Turn off enhanced measurement for this first version to avoid collecting additional interactions. Confirm the site's consent and privacy requirements before enabling collection. If opt-in is required, load the Google tag only after consent. On withdrawal, persist the denied decision and set `window['ga-disable-' + measurementId] = true` for the current page. Clear that flag if the visitor grants consent again. Verify that declining or withdrawing consent stops collection. [Google tag privacy settings](https://developers.google.com/tag-platform/security/guides/privacy)

## 2. Capture a performance baseline

- [ ] Record five cold-cache Lighthouse mobile runs for each live URL before shipping. Keep the same browser and throttling settings and save each host's median LCP, CLS, and Total Blocking Time (TBT). Capture a Chrome Performance trace while switching language and theme to establish a baseline for interactions.

## 3. Add a deferred loader to the resume

- [ ] Add the following inline loader near `</body>` in `markup/pages/index.html`. Keep it scoped to the resume and allowlist both production origins and paths so local, preview, and 404 pages send no traffic. Replace `G-XXXXXXXXXX` with the stream's measurement ID. In the snippet, `canCollect` is a function that returns the current consent decision. Pass `() => true` only if step 1 establishes that no opt-in is required. Otherwise, call `scheduleAnalytics` from the consent flow when consent is already stored or newly granted, reading the current decision each time `canCollect()` runs.

  ```html
  <script>
      let analyticsStarted = false;

      function scheduleAnalytics(canCollect) {
          const productionPages = [
              'https://denistrator.github.io/resume/',
              'https://resume-56q.pages.dev/',
          ];
          if (!productionPages.includes(location.origin + location.pathname) || !canCollect()) {
              return;
          }

          function loadAnalytics() {
              if (analyticsStarted || !canCollect()) {
                  return;
              }
              analyticsStarted = true;

              const measurementId = 'G-XXXXXXXXXX';
              window.dataLayer = window.dataLayer || [];
              function gtag() { window.dataLayer.push(arguments); }
              gtag('js', new Date());
              gtag('config', measurementId);

              const script = document.createElement('script');
              script.async = true;
              script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
              document.head.appendChild(script);
          }

          function queueAnalytics() {
              if (typeof window.requestIdleCallback === 'function') {
                  window.requestIdleCallback(loadAnalytics);
              } else {
                  window.setTimeout(loadAnalytics, 1000);
              }
          }

          if (document.readyState === 'complete') {
              queueAnalytics();
          } else {
              window.addEventListener('load', queueAnalytics, { once: true });
          }
      }
  </script>
  ```

- [ ] Use only `gtag.js` and its default `page_view`. Keep Google resource hints and extra tags out of the page. Delayed loading can miss very short visits, especially on busy devices. [Third-party JavaScript loading guidance](https://web.dev/articles/optimizing-content-efficiency-loading-third-party-javascript)
- [ ] Run `tars build --min` and review the task log. Inspect `builds/index.html` for one loader and one GA4 configuration call. Confirm the canonical still points to GitHub Pages and `builds/404.html` contains no GA4 tag. The workflow in `.github/workflows/deploy.yml` already publishes `builds/` to both hosts.

## 4. Verify performance and collection

- [ ] Before production rollout, compare the baseline and candidate builds in Chrome using a local browser override for the production response and a separate test stream for the candidate. Run Lighthouse and record a Performance trace with collection allowed and with Google requests blocked. Check that the Network panel shows zero analytics requests before `load` and that language switching, theme switching, and the PDF link still work when Google is blocked. Inspect a trace that runs until after the tag executes, since Lighthouse can finish before deferred work begins.
- [ ] Once the change is deployed through the normal workflow, visit the [GitHub Pages resume](https://denistrator.github.io/resume/) and the [Cloudflare Pages resume](https://resume-56q.pages.dev/) in a browser without tracking blockers. Use Tag Assistant to confirm one `page_view` per page load on each host and check that both appear in GA4 Realtime. [Google tag verification](https://developers.google.com/analytics/devguides/collection/ga4/troubleshoot)
- [ ] Repeat the five-run mobile comparison on both live hosts. Treat a repeatable worsening in median LCP, CLS, or TBT beyond baseline run-to-run variation, or a new analytics-related long task overlapping language or theme interaction, as a regression. Disable the loader and recheck if a regression reproduces. Revisit field LCP, CLS, and INP if enough real-user data becomes available.
- [ ] In a GA4 exploration, use **Hostname** as the row dimension and **Views** as the metric. Confirm `denistrator.github.io` and `resume-56q.pages.dev` appear separately once data is processed. Add a **Page location** filter for the two resume URLs if more pages share the stream later. [GA4 dimensions](https://support.google.com/analytics/table/13948007?hl=en-GB)
