'use strict';

const Handlebars = tars.packages.handlebars;
const fs = require('node:fs');
const path = require('node:path');
const { canonicalUrl, imageUrl, profilePage } = require('../../helpers/resume-seo');

let loadedTranslationsPath;
let translations = null;

function loadTranslations() {
    const translationsPath = path.resolve(process.cwd(), tars.config.devPath, 'translations.json');
    if (translationsPath === loadedTranslationsPath) {
        return;
    }

    loadedTranslationsPath = translationsPath;
    try {
        translations = JSON.parse(fs.readFileSync(translationsPath, 'utf8'));
    } catch (_e) {
        translations = {};
    }
}

let currentLang = 'en';

function getNestedValue(obj, keyPath) {
    return keyPath.split('.').reduce((acc, part) => {
        if (acc && typeof acc === 'object') {
            return acc[part];
        }
        return undefined;
    }, obj);
}

const handlebarsHelpers = {
    resumeCanonical() {
        return canonicalUrl;
    },

    resumeCanonicalLabel() {
        const { host, pathname } = new URL(canonicalUrl);
        return host + pathname.replace(/\/$/, '');
    },

    resumeSocialImage() {
        return imageUrl;
    },

    resumeProfileJson(options) {
        const json = JSON.stringify(profilePage(options.data.root)).replace(/</g, '\\u003c');
        return new Handlebars.SafeString(json);
    },

    PhosphorIcon(options) {
        const { iconName, className = `icon__${iconName}`, iconWidth = 24, iconHeight = 24 } = options.hash;

        if (typeof iconName !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(iconName)) {
            throw new Error('PhosphorIcon requires a Phosphor icon name in kebab-case.');
        }

        const iconPath = require.resolve(`@phosphor-icons/core/assets/regular/${iconName}.svg`);
        const svg = fs.readFileSync(iconPath, 'utf8');
        const escapeAttribute = Handlebars.escapeExpression;
        const attributes =
            `class="${escapeAttribute(className)}" width="${escapeAttribute(iconWidth)}" ` +
            `height="${escapeAttribute(iconHeight)}" aria-hidden="true" focusable="false"`;

        return new Handlebars.SafeString(svg.replace('<svg ', `<svg ${attributes} `));
    },

    t(key, options) {
        if (!key || typeof key !== 'string') {
            return '';
        }

        loadTranslations();
        const lang = currentLang;
        const langData = translations[lang];

        if (!langData) {
            return new Handlebars.SafeString(`[missing lang: ${lang}]`);
        }

        const value = getNestedValue(langData, key);

        if (value === undefined) {
            return new Handlebars.SafeString(`[missing: ${key}]`);
        }

        return options.hash.plain ? value : new Handlebars.SafeString(value);
    },

    langCode() {
        return currentLang;
    },

    setLang(lang) {
        if (typeof lang === 'string') {
            currentLang = lang;
        }
        return '';
    },

    langSelect(options) {
        const hash = options.hash;
        if (hash[currentLang] !== undefined) {
            return new Handlebars.SafeString(hash[currentLang]);
        }
        if (hash.default !== undefined) {
            return new Handlebars.SafeString(hash.default);
        }
        return '';
    },
};

module.exports = handlebarsHelpers;
