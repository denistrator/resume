# Crawlability and SEO

## Canonical URL and source data

[GitHub Pages](https://denistrator.github.io/resume/) is the canonical resume. The
[Cloudflare Pages mirror](https://resume-56q.pages.dev/) remains available. Both
deployments publish the same initial HTML with the GitHub Pages canonical link, Open
Graph URL and ProfilePage URL. The sitemap contains one URL because English, Russian
and Ukrainian are views of the same page selected with a browser preference.

The head partial renders Open Graph and Twitter card metadata with the existing
English title and description and the 512 × 512 resume icon. The `ProfilePage` and its
`Person` entity read the same component data as the visible page. Dated Schema.org
roles retain the employment history without presenting StudioRaz as a current
employer. Professional links come from the same data used by the header.

The `build-resume-discovery` task writes `sitemap.xml` and English `llms.txt` during
the TARS build. It builds `llms.txt` from the summary, all eight visible resume sections
in reading order, and public profile and PDF links. The capability descriptions retain
the distinction between commercial and independent development. This file is an optional
discovery aid alongside the HTML, sitemap and robots policy. Update the sitemap
directive in `markup/static/misc/robots.txt` if the canonical host changes in
`tars/user-tasks/helpers/resume-seo.js`.

## Hosting behavior

- Cloudflare Pages applies the media types in `_headers` and serves the top-level
  `404.html` for unmatched paths. This disables the automatic SPA fallback. The
  resume has one page and uses static files for its resources.
  [Cloudflare Pages serving behavior](https://developers.cloudflare.com/pages/configuration/serving-pages/)
  · [Cloudflare Pages headers](https://developers.cloudflare.com/pages/configuration/headers/)
- GitHub Pages serves the text and XML files under `/resume/` with its own media
  types and uses `404.html` for missing project paths. A project deployment cannot
  supply `https://denistrator.github.io/robots.txt`. The project copy at
  `/resume/robots.txt` is publicly readable. Origin-wide policy is controlled by
  the separate site at the hostname root. Submit the canonical GitHub Pages
  sitemap at `https://denistrator.github.io/resume/sitemap.xml`.
  [GitHub Pages custom 404](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site)
  · [Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html#section-2.3)
- The published robots file explicitly allows OAI-SearchBot, ChatGPT-User and
  GPTBot, and lists both sitemap endpoints. Both sitemap files contain the canonical
  GitHub Pages URL. Cloudflare serves the policy at its hostname root. User-initiated
  ChatGPT fetches may follow different rules from automated crawls.
  [OpenAI crawler guidance](https://developers.openai.com/api/docs/bots)

## Verify after deployment

Run the Node 20+ checker from the repository root.

```sh
npm run check:seo
```

Run `node scripts/check-seo.js` directly if you prefer. To check preview or local sites,
pass their base URLs as arguments. The expected canonical URL remains the production URL.

```sh
npm run check:seo -- http://localhost:3004/
```

The report shows status, media type and pass/fail by endpoint, with details for failures.
It checks the initial canonical, social and profile metadata, discovery files and a
missing path. The Cloudflare mirror receives the OpenAI user-agent probes by default
because it serves a root robots file. When passing URLs, the first target receives those
probes. Any failed check exits with status 1. These requests cannot establish how the
edge treats traffic from the crawlers' own networks.
