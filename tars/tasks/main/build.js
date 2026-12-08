'use strict';

const gulp = tars.packages.gulp;
const gutil = tars.packages.gutil;
const runSequence = tars.packages.runSequence.use(gulp);

/**
 * Build release version
 */
module.exports = () => {
    return gulp.task('main:build', (done) => {
        const { devPath } = tars.config;
        const { spriteStylesPath, notify } = tars.options;
        const { stagingPath } = tars.options.build;

        // The shared build tasks write to devPath. Give this build its own output root.
        tars.config.devPath = stagingPath;
        tars.options.spriteStylesPath = `${stagingPath}temp/sprites-${tars.cssPreproc.name}/`;

        function finish(error) {
            tars.config.devPath = devPath;
            tars.options.spriteStylesPath = spriteStylesPath;
            tars.options.notify = notify;

            if (error) {
                done(error);
                return;
            }

            console.log(gutil.colors.black.bold('\n------------------------------------------------------------'));
            tars.say(gutil.colors.green.bold(' Build has been created successfully!'));

            if (tars.config.useBuildVersioning) {
                tars.say(gutil.colors.white.bold('Build version is: ', tars.options.build.version));
            }
            console.log(gutil.colors.black.bold('------------------------------------------------------------\n'));
            done();
        }

        try {
            runSequence(
                'main:build-dev',
                'check-public-repository',
                ['html:modify-html', 'images:minify-images'],
                'css:compress-css',
                'generate-staged-pdfs',
                'check-staged-ats',
                'main:create-build',
                'inline-source',
                'service:zip-build',
                finish,
            );
        } catch (error) {
            finish(error);
        }
    });
};
