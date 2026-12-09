'use strict';

const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const builtSite = path.resolve(__dirname, '../builds');
const reports = path.resolve(__dirname, '../.lighthouse-reports');
const cli = require.resolve('@lhci/cli/src/cli.js');
const portHost = '127.0.0.1';
const sampleCount = 3;
const scoreCategories = ['performance', 'accessibility', 'best-practices', 'seo'];
const agenticCategory = 'agentic-browsing';
const contentTypes = {
    '.css': 'text/css',
    '.html': 'text/html',
    '.ico': 'image/x-icon',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.pdf': 'application/pdf',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.txt': 'text/plain',
    '.woff2': 'font/woff2',
    '.xml': 'application/xml',
};

async function serveBuild(prefix) {
    const notFound = await fs.readFile(path.join(builtSite, '404.html'));
    const server = http.createServer(async (request, response) => {
        let pathname;
        try {
            pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
            if (pathname.includes('\0')) {
                throw new Error('Invalid path.');
            }
        } catch {
            response.writeHead(400).end('Bad request');
            return;
        }

        try {
            const relativePath = pathname.slice(prefix.length) || 'index.html';
            const file = path.resolve(builtSite, relativePath);
            if (!pathname.startsWith(prefix) || !file.startsWith(builtSite + path.sep)) {
                response.writeHead(404, { 'Content-Type': 'text/html' }).end(notFound);
                return;
            }

            const content = await fs.readFile(file);
            response.writeHead(200, { 'Content-Type': contentTypes[path.extname(file)] ?? 'application/octet-stream' });
            response.end(content);
        } catch (error) {
            if (['ENOENT', 'ENOTDIR', 'EISDIR'].includes(error.code)) {
                response.writeHead(404, { 'Content-Type': 'text/html' }).end(notFound);
            } else {
                console.error(`Cannot serve ${pathname}: ${error.message}`);
                response.writeHead(500).end('Internal server error');
            }
        }
    });
    await new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(0, portHost, resolve);
    });
    return server;
}

function collect(directory, urls, formFactor) {
    const chromeFlags = ['--headless=new', '--disable-dev-shm-usage'];
    if (process.env.LIGHTHOUSE_CHROME_NO_SANDBOX === '1') {
        chromeFlags.push('--no-sandbox');
    }
    const args = [
        cli,
        'collect',
        ...urls.map((url) => `--url=${url}`),
        `--numberOfRuns=${sampleCount}`,
        `--settings.chromeFlags=${chromeFlags.join(' ')}`,
    ];
    if (formFactor === 'desktop') {
        args.push('--settings.preset=desktop');
    }

    return new Promise((resolve, reject) => {
        const child = spawn(process.execPath, args, {
            cwd: directory,
            env: { ...process.env, CHROME_PATH: chromium.executablePath() },
            stdio: 'inherit',
        });
        child.on('error', reject);
        child.on('exit', (code, signal) => {
            if (code !== 0) {
                reject(new Error(`Lighthouse collection failed for ${formFactor}: ${signal ?? code}`));
                return;
            }
            resolve();
        });
    });
}

function checkAgentic(report, requiresRootDiscovery) {
    // Mirror Lighthouse's fractional display, which excludes informational and inapplicable audits.
    const category = report.categories?.[agenticCategory];
    assert.ok(category?.categoryScoreDisplayMode === 'fraction', 'Missing Agentic Browsing category.');
    const results = new Map();
    for (const { id, group } of category.auditRefs) {
        const audit = report.audits[id];
        assert.ok(audit, `Missing Agentic Browsing audit: ${id}`);
        if (group !== 'hidden' && !['manual', 'notApplicable', 'informative'].includes(audit.scoreDisplayMode)) {
            results.set(id, audit.score >= 0.9);
        }
    }
    const requiredAudits = ['agent-accessibility-tree', 'cumulative-layout-shift'];
    if (requiresRootDiscovery) {
        requiredAudits.push('llms-txt');
    }
    const passed = [...results.values()].filter(Boolean).length;
    return {
        score: `${passed}/${results.size}`,
        passed: requiredAudits.every((id) => results.get(id) === true) && passed === results.size,
    };
}

async function verifyReports(directory, urls, formFactor) {
    const received = new Map(urls.map((url) => [url, 0]));
    const reportDirectory = path.join(directory, '.lighthouseci');
    const filenames = await fs.readdir(reportDirectory);
    const results = [];
    for (const name of filenames.filter((file) => /^lhr-.*\.json$/.test(file)).sort()) {
        const report = JSON.parse(await fs.readFile(path.join(reportDirectory, name), 'utf8'));
        const url = report.requestedUrl;
        assert.ok(received.has(url) && report.finalDisplayedUrl === url, `Unexpected audit URL: ${url}`);
        assert.equal(report.configSettings.formFactor, formFactor, 'Unexpected audit form factor.');
        assert.ok(!report.runtimeError, report.runtimeError?.message);
        const run = received.get(url) + 1;
        received.set(url, run);
        const agentic = checkAgentic(report, url === urls[0]);
        const scores = scoreCategories.map((category) => report.categories?.[category]?.score);
        const passed = agentic.passed && scores.every((score) => score === 1);
        const cells = scoreCategories.map((_, index) => (scores[index] == null ? 'missing' : scores[index] * 100));
        results.push({
            device: formFactor,
            path: new URL(url).pathname,
            run,
            Performance: cells[0],
            Accessibility: cells[1],
            'Best Practices': cells[2],
            SEO: cells[3],
            Agentic: agentic.score,
            result: passed ? 'PASS' : 'FAIL',
        });
    }
    for (const [url, count] of received) {
        assert.equal(count, sampleCount, `Incomplete Lighthouse runs for ${url}`);
    }
    return results;
}

async function main() {
    try {
        await Promise.all([
            fs.access(path.join(builtSite, 'index.html')),
            fs.access(path.join(builtSite, 'llms.txt')),
            fs.access(path.join(builtSite, 'static/css/main.min.css')),
            fs.access(path.join(builtSite, '404.html')),
        ]);
    } catch {
        throw new Error('Build production first: node tars/run-task.js build --min');
    }
    try {
        await fs.access(chromium.executablePath());
    } catch {
        throw new Error('Install the pinned browser first: npx playwright install chromium');
    }

    await fs.mkdir(reports, { recursive: true });
    const runDirectory = await fs.mkdtemp(path.join(reports, 'run-'));
    console.log(`Lighthouse reports: ${path.relative(process.cwd(), runDirectory)}`);
    const servers = [];
    try {
        const prefixes = ['/', '/resume/'];
        for (const prefix of prefixes) {
            servers.push(await serveBuild(prefix));
        }
        const urls = servers.map((server, index) => `http://${portHost}:${server.address().port}${prefixes[index]}`);
        const results = [];
        for (const formFactor of ['mobile', 'desktop']) {
            const directory = path.join(runDirectory, formFactor);
            await fs.mkdir(directory);
            await collect(directory, urls, formFactor);
            results.push(...(await verifyReports(directory, urls, formFactor)));
        }
        console.table(results);
        assert.ok(
            results.every(({ result }) => result === 'PASS'),
            'Lighthouse score requirements were not met.',
        );
        await fs.writeFile(path.join(runDirectory, 'passed'), '');
    } finally {
        await Promise.all(servers.map((server) => new Promise((resolve) => server.close(resolve))));
    }
}

async function cleanReports() {
    const entries = await fs.readdir(reports, { withFileTypes: true }).catch((error) => {
        if (error.code === 'ENOENT') {
            return [];
        }
        throw error;
    });
    const runs = await Promise.all(
        entries
            .filter((entry) => entry.isDirectory() && /^run-[a-z\d]{6}$/i.test(entry.name))
            .map(async ({ name }) => {
                const directory = path.join(reports, name);
                return { directory, created: (await fs.stat(directory)).birthtimeMs };
            }),
    );
    runs.sort((a, b) => b.created - a.created);
    const latestFailure = await findLatestFailure(runs);
    const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const expired = runs.slice(1).filter((run) => run !== latestFailure && run.created < cutoff);
    for (const { directory } of expired) {
        await fs.rm(directory, { recursive: true, force: true });
    }
    console.log(`Removed ${expired.length} old Lighthouse report directories.`);
}

async function findLatestFailure(runs) {
    for (const run of runs) {
        try {
            await fs.access(path.join(run.directory, 'passed'));
        } catch (error) {
            if (error.code === 'ENOENT') {
                return run;
            }
            throw error;
        }
    }
}

const task = process.argv.includes('--clean') ? cleanReports : main;
task().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
