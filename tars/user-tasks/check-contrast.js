'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

function checkContrast(done) {
    const { log, colors } = tars.packages.gutil;
    const source = fs.readFileSync(path.join(__dirname, '../../markup/static/scss/vars.scss'), 'utf8');
    const tokens = (block) =>
        Object.fromEntries(
            [...block.matchAll(/--(color-[\w-]+):\s*(#[\da-f]{3,6});/gi)].map((match) => [match[1], match[2]]),
        );
    const light = tokens(source.match(/:root\s*\{([^}]+)\}/)[1]);
    const dark = { ...light, ...tokens(source.match(/\[data-theme="dark"\]\s*\{([^}]+)\}/)[1]) };

    function rgb(hex) {
        const value =
            hex.length === 4
                ? hex
                      .slice(1)
                      .split('')
                      .map((digit) => digit + digit)
                      .join('')
                : hex.slice(1);
        return [0, 2, 4].map((index) => parseInt(value.slice(index, index + 2), 16) / 255);
    }

    function blend(foreground, background, alpha) {
        return foreground.map((value, index) => value * alpha + background[index] * (1 - alpha));
    }

    function luminance(color) {
        const linear = color.map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
        return linear.reduce((total, value, index) => total + value * [0.2126, 0.7152, 0.0722][index], 0);
    }

    function contrast(foreground, background) {
        const [lower, upper] = [luminance(foreground), luminance(background)].sort((a, b) => a - b);
        return (upper + 0.05) / (lower + 0.05);
    }

    let checks = 0;
    for (const [theme, values] of [
        ['light', light],
        ['dark', dark],
    ]) {
        const color = (name) => rgb(values[`color-${name}`]);
        const background = color('bg');
        // The page is 98% opaque over a background/edge gradient. Check both endpoint backdrops.
        const surfaces = [background, blend(background, color('border'), 0.98)];
        const accent = rgb(theme === 'light' ? '#d97706' : '#fbbf24');
        const results = [];

        function check(label, foreground, backdrops, minimum) {
            const ratio = Math.min(...backdrops.map((backdrop) => contrast(foreground, backdrop)));
            assert.ok(ratio >= minimum, `${theme} ${label}: ${ratio.toFixed(3)}:1 is below ${minimum}:1`);
            results.push(`${label} ${ratio.toFixed(2)}:1`);
            checks++;
        }

        for (const name of [
            'absolute',
            'text-primary',
            'text-secondary',
            'text-muted',
            'link',
            'link-hover',
            'skill-separator',
        ]) {
            check(name, color(name), surfaces, 7);
        }
        const hover = surfaces.map((surface) => blend(accent, surface, 0.08));
        const badge = surfaces.map((surface) => blend(accent, surface, theme === 'light' ? 0.1 : 0.12));
        const badgeHover = surfaces.map((surface) => blend(accent, surface, 0.2));
        check('header hover text', color('link-hover'), hover, 7);
        check('badge text', color('link'), badge, 7);
        check('badge hover text', color('link-hover'), badgeHover, 7);
        check('skip text', color('skip-text'), [color('skip-bg')], 7);
        // 7:1 is a stronger project focus-color target; SC 2.4.13 itself specifies 3:1 plus area.
        check('focus color', color('focus'), [...surfaces, ...hover], 7);
        check('control boundary', color('border'), surfaces, 3);
        check('scrollbar thumb', color('scrollbar-thumb'), [color('scrollbar-track')], 3);
        // Native language levels use muted text on the white printed page.
        if (theme === 'light') {
            check('printed language level', color('text-muted'), [rgb('#fff')], 7);
        }

        log(colors.cyan(`${theme}:`), results.join('; '));
    }
    log(
        colors.green(`${checks} contrast checks passed.`),
        'Token/state coverage only; inspect rendered focus area and other surfaces separately.',
    );
    done();
}

module.exports = () => tars.packages.gulp.task('check-contrast', checkContrast);
