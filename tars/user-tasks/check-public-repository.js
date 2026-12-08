'use strict';

const gulp = tars.packages.gulp;
const { log, colors } = tars.packages.gutil;
const {
    checkTrackedFiles,
    formatFinding,
} = require('./helpers/public-repository-checker');

module.exports = function() {
    return gulp.task('check-public-repository', async function() {
        let findings;

        try {
            findings = await checkTrackedFiles();
        } catch (error) {
            const detail = error instanceof Error ? error.message : String(error);
            throw new Error(`Public repository check could not be completed: ${detail}`);
        }

        if (findings.length === 0) {
            log(colors.green('Public repository check passed.'));
            return;
        }

        for (const finding of findings) {
            log(colors.red(formatFinding(finding)));
        }

        throw new Error(`Public repository check failed with ${findings.length} finding(s).`);
    });
};
