'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');
const readComponentData = require('./helpers/read-component-data');

const { header } = readComponentData(path.resolve(__dirname, '../../markup/components/header/data/data.js'));
const pdfName = (locale) => path.join('media', `${header.pdfBaseName}-${locale}.pdf`);
const locales = ['en', 'ru', 'uk', 'he'];

async function validateTranslations(page, translations) {
    const keys = await page.evaluate(() => {
        const keys = new Set();
        document.querySelectorAll('[data-i18n]').forEach((element) => {
            keys.add(element.getAttribute('data-i18n'));
        });
        document.querySelectorAll('[data-i18n-attr]').forEach((element) => {
            for (const mapping of element.getAttribute('data-i18n-attr').split(';')) {
                const [attribute, key] = mapping.split(':');
                if (attribute && key) {
                    keys.add(key.trim());
                }
            }
        });
        return [...keys];
    });

    const missing = [];
    for (const locale of locales) {
        for (const key of keys) {
            const value = key.split('.').reduce((entry, part) => entry?.[part], translations?.[locale]);
            if (typeof value !== 'string' || !value.trim()) {
                missing.push(`${locale}: ${key}`);
            }
        }
    }
    if (missing.length > 0) {
        throw new Error(`Missing or empty translations:\n${missing.join('\n')}`);
    }
}

async function generatePdfs(directory) {
    const root = path.resolve(directory);
    await fs.access(path.join(root, 'index.html'));
    const translations = JSON.parse(await fs.readFile(path.join(root, 'translations.json'), 'utf8'));
    const origin = 'http://resume.local';
    const browser = await chromium.launch({ timeout: 30_000 });
    try {
        const context = await browser.newContext({
            viewport: { width: 1280, height: 900 },
            colorScheme: 'light',
            serviceWorkers: 'block',
        });
        await context.route('**/*', async (route) => {
            const url = new URL(route.request().url());
            const file = path.resolve(root, `.${decodeURIComponent(url.pathname)}`);
            if (url.origin !== origin || (file !== root && !file.startsWith(root + path.sep))) {
                return route.abort();
            }
            try {
                await route.fulfill({ path: file === root ? path.join(root, 'index.html') : file });
            } catch (error) {
                if (error.code !== 'ENOENT') {
                    throw error;
                }
                await route.fulfill({ status: 404 });
            }
        });

        const exports = [];
        for (const locale of locales) {
            const page = await context.newPage();
            await page.addInitScript((language) => localStorage.setItem('preferred-lang', language), locale);
            await page.goto(origin);
            await page.waitForFunction(
                (language) =>
                    document.documentElement.lang === language &&
                    document.documentElement.matches(language === 'he' ? '[dir="rtl"]' : ':dir(ltr)') &&
                    document.documentElement.hasAttribute('data-lang-ready'),
                locale,
            );
            if (locale === 'en') {
                await validateTranslations(page, translations);
            }
            await page.emulateMedia({ media: 'print' });
            await page.evaluate(() => document.fonts.ready);
            if ((await page.locator('.skip-link').evaluate((link) => getComputedStyle(link).display)) !== 'none') {
                throw new Error('The resume print stylesheet did not load.');
            }
            const pdf = await page.pdf({
                format: 'A4',
                scale: locale === 'en' ? 0.95 : 0.92,
                tagged: true,
                displayHeaderFooter: false,
                margin: { top: '10mm', right: '10mm', bottom: '10mm', left: '10mm' },
            });
            exports.push([path.join(root, pdfName(locale)), pdf]);
            await page.close();
        }

        await fs.mkdir(path.join(root, 'media'), { recursive: true });
        const { log, colors } = tars.packages.gutil;
        for (const [file, pdf] of exports) {
            await fs.writeFile(file, pdf);
            log('Generated', colors.cyan(path.relative(process.cwd(), file)));
        }
    } finally {
        await browser.close();
    }
}

module.exports = () => {
    const { gulp } = tars.packages;
    gulp.task('generate-staged-pdfs', () => generatePdfs(tars.config.devPath));
    gulp.task('generate-pdfs', async () => {
        const directory = tars.flags.directory ?? process.env.RESUME_PDF_DIRECTORY ?? tars.options.build.path;
        if (typeof directory !== 'string' || !directory.trim()) {
            throw new Error('Provide a built site directory with --directory or RESUME_PDF_DIRECTORY.');
        }
        await generatePdfs(directory);
    });
};
