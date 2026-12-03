'use strict';

const gulp = tars.packages.gulp;
const del = tars.packages.del;
const { mkdir } = require('fs').promises;
const preprocExtension = tars.cssPreproc.mainExt;

/**
 * Clean build output and prepare the production sprite directory
 */
module.exports = () => {
    return gulp.task('service:clean', async () => {
        const { devPath } = tars.config;
        const { build, spriteStylesPath, watch } = tars.options;
        const isProductionBuild = devPath === build.stagingPath;
        const pathsToDel = [devPath];

        if (!isProductionBuild) {
            pathsToDel.push(
                `${spriteStylesPath}sprite_96.${preprocExtension}`,
                `${spriteStylesPath}svg-fallback-sprite.${preprocExtension}`,
                `${spriteStylesPath}svg-sprite.${preprocExtension}`,
                './.tmpTemplater/',
                './.tmpPreproc/',
            );
        }

        if (!tars.config.useBuildVersioning && (isProductionBuild || !watch.isActive)) {
            pathsToDel.push(tars.options.build.path);
        }

        await del(pathsToDel, { force: true });

        if (isProductionBuild) {
            await mkdir(spriteStylesPath, { recursive: true });
        }
    });
};
