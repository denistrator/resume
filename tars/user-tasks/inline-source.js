'use strict';

const inlineSource = require('gulp-inline-source');
const { gulp, plumber } = tars.packages;
const { notifier } = tars.helpers;

module.exports = () => {
    return gulp.task('inline-source', () =>
        gulp
            .src('./builds/*.html')
            .pipe(
                plumber({
                    errorHandler(error) {
                        notifier.error('An error occurred while inlining sources in HTML.', error);
                    },
                }),
            )
            .pipe(inlineSource())
            .pipe(gulp.dest('./builds'))
            .pipe(notifier.success('HTML sources inlined')),
    );
};
