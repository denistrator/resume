(() => {
    const toggle = document.querySelector('[data-appearance-toggle]');
    if (!toggle) {
        return;
    }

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

        document.querySelectorAll('[data-appearance-state]').forEach((state) => {
            state.hidden = state.getAttribute('data-appearance-state') !== preference;
        });
    }

    toggle.addEventListener('click', () => {
        const preferences = ['system', 'light', 'dark'];
        preference = preferences[(preferences.indexOf(preference) + 1) % preferences.length];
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
})();
