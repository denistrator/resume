'use strict';

const fs = require('node:fs');
const path = require('node:path');
const readComponentData = require('./helpers/read-component-data');
const { canonicalUrl, llmsText } = require('./helpers/resume-seo');

module.exports = () => {
    return tars.packages.gulp.task('build-resume-discovery', (done) => {
        const components = [
            'header',
            'employment',
            'achievements',
            'experience',
            'soft-skills',
            'full-stack',
            'ai-engineering',
            'hard-skills',
            'languages',
            'education',
        ];
        const data = Object.assign(
            {},
            ...components.map((name) =>
                readComponentData(path.join('markup', tars.config.fs.componentsFolderName, name, 'data', 'data.js')),
            ),
        );
        const output = tars.config.devPath;
        const sitemap = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            `    <url><loc>${canonicalUrl}</loc></url>`,
            '</urlset>',
            '',
        ].join('\n');

        fs.writeFileSync(path.join(output, 'sitemap.xml'), sitemap);
        fs.writeFileSync(path.join(output, 'llms.txt'), llmsText(data));
        const { log, colors } = tars.packages.gutil;
        log('Generated sitemap.xml and llms.txt in', colors.cyan(path.relative(process.cwd(), output)));
        done();
    });
};
