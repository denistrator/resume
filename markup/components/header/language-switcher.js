(() => {
    const STORAGE_KEY = 'preferred-lang';
    const DEFAULT_LANG = 'en';
    const picker = document.querySelector('.language-picker');

    if (!picker) {
        return;
    }

    const html = document.documentElement;
    const select = picker.querySelector('.header-picker-select');
    const menuItems = [...picker.querySelectorAll('.header-picker-option')];
    const currentLabel = picker.querySelector('#language-picker-current');
    const status = document.querySelector('.language-picker-status');
    const pdfLink = document.querySelector('[data-resume-pdf-base]');

    let catalog = null;
    let pendingCatalogRequest = null;
    let appliedLanguage = DEFAULT_LANG;
    let latestSelectionId = 0;

    function getOwnValue(object, key) {
        return object && typeof object === 'object' && Object.hasOwn(object, key) ? object[key] : undefined;
    }

    function getTranslation(locale, keyPath) {
        const value = keyPath.split('.').reduce(getOwnValue, locale);
        return typeof value === 'string' ? value : undefined;
    }

    function renderText(element, value) {
        const lines = value.split(/<br\s*\/?>/gi);
        if (lines.length === 1) {
            element.textContent = value;
            return;
        }
        element.replaceChildren(
            ...lines.flatMap((line, index) => (index === 0 ? [line] : [document.createElement('br'), line])),
        );
    }

    async function loadCatalog() {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        try {
            const response = await fetch('translations.json', { signal: controller.signal });
            if (!response.ok) {
                throw new Error(`Translation request returned HTTP ${response.status}.`);
            }
            catalog = await response.json();
        } catch (error) {
            console.error('Failed to load translations:', error);
        } finally {
            clearTimeout(timeout);
            pendingCatalogRequest = null;
        }
    }

    function renderAttributes(element, locale) {
        for (const pair of element.dataset.i18nAttr.split(';')) {
            const [attribute, key] = pair.split(':').map((part) => part.trim());
            if (!attribute || !key) {
                continue;
            }
            const value = getTranslation(locale, key);
            if (value !== undefined) {
                element.setAttribute(attribute, value);
            }
        }
    }

    function renderTranslations(locale) {
        for (const element of document.querySelectorAll('[data-i18n]')) {
            const value = getTranslation(locale, element.dataset.i18n);
            if (value !== undefined) {
                renderText(element, value);
            }
        }

        for (const element of document.querySelectorAll('[data-i18n-attr]')) {
            renderAttributes(element, locale);
        }
    }

    function applyLanguage(language, locale) {
        renderTranslations(locale);
        html.lang = language;
        html.dir = language === 'he' ? 'rtl' : 'ltr';
        appliedLanguage = language;

        select.value = language;
        currentLabel.lang = language;
        currentLabel.textContent = select.selectedOptions[0].textContent.trim();
        for (const item of menuItems) {
            item.setAttribute('aria-checked', String(item.value === language));
        }
        if (pdfLink) {
            pdfLink.setAttribute('href', `${pdfLink.dataset.resumePdfBase}-${language}.pdf`);
        }
    }

    function savePreference(language) {
        try {
            localStorage.setItem(STORAGE_KEY, language);
        } catch {
            // Keep the applied language when storage is unavailable.
        }
    }

    function finishSelection(language, fromPicker) {
        if (language !== appliedLanguage) {
            const locale = getOwnValue(catalog, language);
            if (!locale || typeof locale !== 'object' || Array.isArray(locale)) {
                catalog = null;
                select.value = appliedLanguage;
                status.textContent = fromPicker ? status.dataset.error : '';
                return;
            }
            applyLanguage(language, locale);
        }
        if (fromPicker) {
            savePreference(language);
        }
    }

    async function selectLanguage(language, source) {
        if (!menuItems.some((item) => item.value === language)) {
            return;
        }

        const selectionId = ++latestSelectionId;
        const fromPicker = source === 'picker';
        status.textContent = '';
        if (fromPicker) {
            select.value = language;
        }
        if (language !== appliedLanguage && !catalog) {
            pendingCatalogRequest ??= loadCatalog();
            await pendingCatalogRequest;
        }
        if (selectionId === latestSelectionId) {
            finishSelection(language, fromPicker);
        }
    }

    picker.addEventListener('pickerchange', (event) => selectLanguage(event.detail, 'picker'));

    const savedLanguage = html.getAttribute('data-pending-lang');
    selectLanguage(savedLanguage ?? DEFAULT_LANG, 'startup').finally(() => html.setAttribute('data-lang-ready', ''));
})();
