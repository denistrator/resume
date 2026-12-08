'use strict';

const htmlmin = require('gulp-htmlmin');
const { gulp, plumber } = tars.packages;
const { notifier } = tars.helpers;

module.exports = () => {
    return gulp.task('minify-html', () =>
        gulp
            .src('./builds/*.html')
            .pipe(
                plumber({
                    errorHandler(error) {
                        notifier.error('An error occurred while minifying HTML.', error);
                    },
                }),
            )
            .pipe(htmlmin({ collapseWhitespace: true }))
            .pipe(gulp.dest('./builds'))
            .pipe(notifier.success('HTML minified')),
    );
};
