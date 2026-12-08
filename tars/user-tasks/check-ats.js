'use strict';

const { stat } = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');
const readComponentData = require('./helpers/read-component-data');

const checkerUrl = new URL('https://resumeats.io/');
const timeout = 30_000;
const { header } = readComponentData(path.resolve(__dirname, '../../markup/components/header/data/data.js'));
const englishPdf = path.join('media', `${header.pdfBaseName}-en.pdf`);

async function scorePdf(pdfPath) {
    const browser = await chromium.launch({ timeout });
    try {
        const context = await browser.newContext({ serviceWorkers: 'block' });
        // ResumeATS extracts and scores the file in the browser. Only load its page and static assets.
        await context.route('**/*', (route) => {
            const request = route.request();
            const url = new URL(request.url());
            const isCheckerAsset =
                url.pathname === '/' || url.pathname === '/_payload.json' || url.pathname.startsWith('/_nuxt/');
            if (request.method() === 'GET' && url.origin === checkerUrl.origin && isCheckerAsset) {
                return route.continue();
            }
            return route.abort();
        });
        await context.routeWebSocket('**/*', (socket) => socket.close());

        const page = await context.newPage();
        page.setDefaultTimeout(timeout);
        const response = await page.goto(checkerUrl.href);
        if (!response?.ok()) {
            throw new Error(`ResumeATS returned HTTP ${response?.status() ?? 'unknown'}.`);
        }

        // Confirm the controls respond before selecting the file on the pre-rendered page.
        await page.waitForFunction(() => {
            const paste = [...document.querySelectorAll('button[aria-pressed]')].find(
                (button) => button.textContent.trim() === 'Paste text',
            );
            if (paste?.getAttribute('aria-pressed') === 'true') {
                return true;
            }
            paste?.click();
            return false;
        });
        await page.getByRole('button', { name: 'Upload file', exact: true }).click();
        await page.locator('input[type="file"][accept*=".pdf"]').setInputFiles(pdfPath);
        const result = page.locator('.results .score');
        const score = (await result.locator('.n').textContent()).trim();
        const scale = (await result.locator('.of').textContent()).trim();
        if (!/^\d{1,3}$/.test(score) || Number(score) > 100 || scale !== '/100') {
            throw new Error('The checker returned an unrecognized score format.');
        }

        const findings = await page.locator('.results .checks li.warn, .results .checks li.fail').allInnerTexts();
        return { score: Number(score), findings };
    } finally {
        await browser.close();
    }
}

async function checkAts(pdfPath) {
    const file = await stat(pdfPath);
    if (!file.isFile() || file.size === 0) {
        throw new Error(`ResumeATS needs a nonempty PDF: ${pdfPath}`);
    }

    let result;
    try {
        result = await scorePdf(pdfPath);
    } catch (error) {
        throw new Error(`Could not get a ResumeATS score for ${path.basename(pdfPath)}. ${error.message}`);
    }

    const { log, colors } = tars.packages.gutil;
    const passed = result.score === 100;
    const score = `${result.score}/100`;
    log('ResumeATS', colors.cyan(path.basename(pdfPath)), passed ? colors.green(score) : colors.red(score));
    if (!passed) {
        for (const finding of result.findings) {
            log(colors.yellow(finding.replace(/\s*\n\s*/g, ' — ')));
        }
        throw new Error('ResumeATS requires 100/100.');
    }
}

module.exports = () => {
    const { gulp } = tars.packages;
    gulp.task('check-staged-ats', () => checkAts(path.join(tars.config.devPath, englishPdf)));
    gulp.task('check-ats', gulp.series('main:build'));
    gulp.task('check-ats-pdf', async () => {
        const pdfPath = tars.flags.pdf ?? process.env.RESUME_ATS_PDF;
        if (typeof pdfPath !== 'string' || !pdfPath.trim()) {
            throw new Error('Provide --pdf or RESUME_ATS_PDF, or run tars run check-ats --flags "--min".');
        }
        await checkAts(pdfPath);
    });
};
