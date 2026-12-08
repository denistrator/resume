'use strict';

const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const [task, ...flags] = process.argv.slice(2);

try {
    if (!task) {
        throw new Error('Provide a TARS task name.');
    }
    const npmRoot = execFileSync('npm', ['root', '-g'], {
        encoding: 'utf8',
    }).trim();
    const cliRoot = path.join(npmRoot, 'tars-cli');
    if (!fs.existsSync(path.join(cliRoot, 'bin/tars.js'))) {
        throw new Error('Install TARS-CLI with npm install -g tars-cli --ignore-scripts.');
    }

    // Resolve builder packages the same way as TARS-CLI, without its exit-code-swallowing launcher.
    const cliDependencies = path.join(cliRoot, 'node_modules');
    const gulpCli = require.resolve('gulp/bin/gulp.js', { paths: [cliRoot] });
    const result = spawnSync(process.execPath, [gulpCli, task, ...flags], {
        stdio: 'inherit',
        env: {
            ...process.env,
            cliRoot,
            npmRoot: (fs.existsSync(cliDependencies) ? cliDependencies : npmRoot) + path.sep,
        },
    });
    if (result.error) {
        throw result.error;
    }
    if (result.signal) {
        throw new Error(`Gulp was interrupted by ${result.signal}.`);
    }
    process.exitCode = result.status ?? 1;
} catch (error) {
    console.error(`TARS task failed: ${error.message}`);
    process.exitCode = 1;
}
