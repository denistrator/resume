'use strict';

const { canonicalUrl } = require('./helpers/resume-seo');

const crawlers = ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot'];
const mirrorUrl = 'https://resume-56q.pages.dev/';
const missingAsset = 'crawlability-missing-test.png';

function attributes(tag) {
    return Object.fromEntries(
        [...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(
            ([, key, doubleQuoted, singleQuoted, unquoted]) => [key, doubleQuoted ?? singleQuoted ?? unquoted],
        ),
    );
}

function checkHomepage(html) {
    const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
    const links = [...head.matchAll(/<link\b[^>]*>/gi)].map(([tag]) => attributes(tag));
    const canonicalLinks = links.filter(({ rel }) => rel === 'canonical');
    if (canonicalLinks.length !== 1 || canonicalLinks[0].href !== canonicalUrl) {
        return `Expected one canonical link to ${canonicalUrl}`;
    }

    const meta = Object.fromEntries(
        [...head.matchAll(/<meta\b[^>]*>/gi)].map(([tag]) => {
            const { name, property, content } = attributes(tag);
            return [property ?? name, content];
        }),
    );
    const required = [
        'description',
        'og:type',
        'og:title',
        'og:description',
        'og:image',
        'twitter:card',
        'twitter:title',
        'twitter:description',
        'twitter:image',
    ];
    const missing = required.filter((key) => !meta[key]);
    if (missing.length || meta['og:url'] !== canonicalUrl) {
        return `Missing or incorrect metadata: ${[...missing, ...(meta['og:url'] === canonicalUrl ? [] : ['og:url'])].join(', ')}`;
    }

    const scripts = [...head.matchAll(/(<script\b[^>]*>)([\s\S]*?)<\/script>/gi)];
    const profile = scripts.find(([, tag]) => attributes(tag).type === 'application/ld+json');
    try {
        const data = JSON.parse(profile?.[2]);
        if (data['@type'] === 'ProfilePage' && data.mainEntity?.['@type'] === 'Person' && data.url === canonicalUrl) {
            return '';
        }
    } catch {
        return 'Missing or invalid JSON-LD';
    }
    return 'Expected ProfilePage and Person JSON-LD for the canonical URL';
}

function checkRobots(text) {
    const groups = text.trim().split(/\r?\n\s*\r?\n/);
    const allowed = ['*', ...crawlers].every((bot) =>
        groups.some((group) => {
            const lines = group.split(/\r?\n/).map((line) => line.trim().toLowerCase());
            return lines.includes(`user-agent: ${bot.toLowerCase()}`) && lines.includes('allow: /');
        }),
    );
    if (!allowed) {
        return 'Missing robots allowances';
    }
    return text.split(/\r?\n/).includes(`Sitemap: ${new URL('sitemap.xml', canonicalUrl)}`)
        ? ''
        : 'Missing canonical sitemap directive';
}

function checkSitemap(xml) {
    const entries = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(([, url]) => url);
    return entries.length === 1 && entries[0] === canonicalUrl
        ? ''
        : 'Expected the canonical resume as the only sitemap URL';
}

async function probe(base, check) {
    const url = new URL(check.path, base);
    const name = check.agent ? `${check.agent} · ${url.pathname}` : url.pathname;

    try {
        const response = await fetch(url, {
            headers: check.agent ? { 'User-Agent': check.agent } : {},
            signal: AbortSignal.timeout(10000),
        });
        const type = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase() || '—';
        const notes = [];

        if (response.status !== check.status) {
            notes.push(`Expected HTTP ${check.status}`);
        }
        if (!check.types.includes(type)) {
            notes.push(`Expected ${check.types.join(' or ')}`);
        }
        if (check.validate && notes.length === 0) {
            const problem = check.validate(await response.text());
            if (problem) {
                notes.push(problem);
            }
        } else {
            await response.body?.cancel();
        }
        return { name, status: response.status, type, issue: notes.join('. ') };
    } catch (error) {
        const cause = error.cause?.code;
        return { name, status: '—', type: '—', issue: cause ? `${error.message} (${cause})` : error.message };
    }
}

async function checkSeo() {
    const requested = [tars.flags.site ?? []].flat();
    const targets = (requested.length ? requested : [canonicalUrl, mirrorUrl]).map((target) => {
        if (typeof target !== 'string') {
            throw new Error('Provide a site URL with --site.');
        }
        const url = new URL(target);
        if (!['http:', 'https:'].includes(url.protocol) || url.search || url.hash) {
            throw new Error(`Expected an HTTP(S) site URL without a query or fragment: ${target}`);
        }
        if (!url.pathname.endsWith('/')) {
            url.pathname += '/';
        }
        return url;
    });
    const crawlerTarget = requested.length ? targets[0] : targets[1];
    const text = ['text/plain'];
    const html = ['text/html'];
    const checks = [
        { path: '', status: 200, types: html, validate: checkHomepage },
        { path: 'robots.txt', status: 200, types: text, validate: checkRobots },
        { path: 'sitemap.xml', status: 200, types: ['application/xml', 'text/xml'], validate: checkSitemap },
        {
            path: 'llms.txt',
            status: 200,
            types: text,
            validate: (body) =>
                body.startsWith('# ') && body.includes(canonicalUrl) ? '' : 'Missing resume heading or canonical URL',
        },
        { path: 'favicon/favicon-512-512.png', status: 200, types: ['image/png'] },
        { path: 'translations.json', status: 200, types: ['application/json'] },
        { path: missingAsset, status: 404, types: html },
    ];
    const botChecks = crawlers.flatMap((agent) => [checks[0], checks[1]].map((check) => ({ ...check, agent })));
    const results = await Promise.all(
        targets.map(async (target) => ({
            target,
            rows: await Promise.all(
                (target === crawlerTarget ? [...checks, ...botChecks] : checks).map((check) => probe(target, check)),
            ),
        })),
    );

    const { log, colors } = tars.packages.gutil;
    for (const { target, rows } of results) {
        log('Resume SEO checks for', colors.cyan(target.href));
        for (const { name, status, type, issue } of rows) {
            const details = `${name} · HTTP ${status} · ${type}`;
            log(issue ? colors.red('FAIL') : colors.green('PASS'), issue ? `${details} · ${issue}` : details);
        }
    }

    const rows = results.flatMap((result) => result.rows);
    const failures = rows.filter((row) => row.issue).length;
    if (failures) {
        throw new Error(`SEO checks failed: ${rows.length - failures}/${rows.length} checks passed.`);
    }
    log(colors.green(`${rows.length}/${rows.length} SEO checks passed.`));
}

module.exports = () => tars.packages.gulp.task('check-seo', checkSeo);
