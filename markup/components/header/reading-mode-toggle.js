(() => {
    const picker = document.querySelector('.appearance-picker');
    if (!picker) {
        return;
    }

    const select = picker.querySelector('.header-picker-select');
    const menuItems = [...picker.querySelectorAll('.header-picker-option')];
    const states = picker.querySelectorAll('[data-appearance-state]');
    const html = document.documentElement;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    let preference = 'system';
    let printing = false;

    try {
        const stored = localStorage.getItem('theme');
        if (['light', 'dark'].includes(stored)) {
            preference = stored;
        }
    } catch (_error) {
        // Use the system preference when storage is unavailable.
    }

    function applyTheme() {
        const systemTheme = prefersDark.matches ? 'dark' : 'light';
        let theme = preference === 'system' ? systemTheme : preference;
        if (printing) {
            theme = 'light';
        }

        html.setAttribute('data-theme', theme);
        html.style.colorScheme = theme;
        if (themeColor) {
            themeColor.setAttribute('content', theme === 'dark' ? '#1c1917' : '#fffbeb');
        }
    }

    function syncPicker() {
        select.value = preference;
        for (const option of menuItems) {
            option.setAttribute('aria-checked', String(option.value === preference));
        }
        for (const state of states) {
            state.hidden = state.dataset.appearanceState !== preference;
        }
    }

    picker.addEventListener('pickerchange', (event) => {
        const requestedPreference = event.detail;
        if (!menuItems.some((item) => item.value === requestedPreference)) {
            return;
        }
        preference = requestedPreference;
        try {
            if (preference === 'system') {
                localStorage.removeItem('theme');
            } else {
                localStorage.setItem('theme', preference);
            }
        } catch (_error) {
            // Keep the selected appearance for this page even if it cannot be saved.
        }
        applyTheme();
        syncPicker();
    });

    prefersDark.addEventListener('change', applyTheme);
    window.addEventListener('beforeprint', () => {
        printing = true;
        applyTheme();
    });
    window.addEventListener('afterprint', () => {
        printing = false;
        applyTheme();
    });
    applyTheme();
    syncPicker();
})();
