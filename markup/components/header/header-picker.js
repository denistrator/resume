(() => {
    function bindPicker(picker) {
        const select = picker.querySelector('.header-picker-select');
        const trigger = picker.querySelector('.header-picker-trigger');
        const menu = picker.querySelector('.header-picker-menu');
        const menuItems = [...menu.querySelectorAll('.header-picker-option')];
        const desktop = window.matchMedia('(min-width: 30rem)');
        const scrollport = picker.closest('.page-wrapper');

        let pickerHasFocus = false;
        let previousDesktopMatch = desktop.matches;

        function positionMenu() {
            const gap = 8;
            const viewport = scrollport?.getBoundingClientRect();
            const left = Math.max(0, viewport?.left ?? 0) + gap;
            const right = Math.min(document.documentElement.clientWidth, viewport?.right ?? window.innerWidth) - gap;
            const anchor = picker.getBoundingClientRect();
            const below =
                Math.min(window.innerHeight, viewport?.bottom ?? window.innerHeight) - anchor.bottom - gap * 2;
            const above = anchor.top - Math.max(0, viewport?.top ?? 0) - gap * 2;

            menu.style.removeProperty('--picker-menu-shift');
            menu.style.maxBlockSize = '';
            menu.toggleAttribute('data-above', false);
            const bounds = menu.getBoundingClientRect();
            const placeAbove = bounds.height > below && above > below;
            menu.toggleAttribute('data-above', placeAbove);
            menu.style.maxBlockSize = `${Math.max(0, placeAbove ? above : below)}px`;
            const shift = Math.max(left - bounds.left, Math.min(0, right - bounds.right));
            menu.style.setProperty('--picker-menu-shift', `${shift}px`);
        }

        function openMenu(index) {
            menu.hidden = false;
            trigger.setAttribute('aria-expanded', 'true');
            positionMenu();
            menuItems[index].focus();
        }

        function closeMenu(restoreFocus = false) {
            if (menu.hidden) {
                return;
            }
            if (restoreFocus) {
                trigger.focus({ preventScroll: true });
            }
            menu.hidden = true;
            trigger.setAttribute('aria-expanded', 'false');
        }

        function requestSelection(value) {
            // Both models receive the requested option value as a string.
            picker.dispatchEvent(new CustomEvent('pickerchange', { detail: value }));
        }

        select.addEventListener('change', () => requestSelection(select.value));
        trigger.addEventListener('click', () => {
            if (menu.hidden) {
                openMenu(0);
            } else {
                closeMenu(true);
            }
        });
        trigger.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                openMenu(event.key === 'ArrowDown' ? 0 : menuItems.length - 1);
            }
        });

        for (const option of menuItems) {
            option.addEventListener('click', () => {
                closeMenu(true);
                requestSelection(option.value);
            });
        }

        menu.addEventListener('keydown', (event) => {
            const index = menuItems.indexOf(event.target);
            const last = menuItems.length - 1;
            switch (event.key) {
                case 'ArrowDown':
                    menuItems[(index + 1) % menuItems.length].focus();
                    break;
                case 'ArrowUp':
                    menuItems[(index + last) % menuItems.length].focus();
                    break;
                case 'Home':
                    menuItems[0].focus();
                    break;
                case 'End':
                    menuItems[last].focus();
                    break;
                case 'Escape':
                    event.stopPropagation();
                    closeMenu(true);
                    break;
                case 'Tab':
                    closeMenu(true);
                    return;
                default:
                    return;
            }
            event.preventDefault();
        });

        picker.addEventListener('focusin', () => {
            pickerHasFocus = true;
        });
        // CSS can hide the focused control before matchMedia reports the breakpoint change.
        picker.addEventListener('focusout', (event) => {
            if (previousDesktopMatch === desktop.matches && !picker.contains(event.relatedTarget)) {
                pickerHasFocus = false;
                closeMenu();
            }
        });
        document.addEventListener('pointerdown', (event) => {
            if (!picker.contains(event.target)) {
                closeMenu();
            }
        });
        desktop.addEventListener('change', () => {
            previousDesktopMatch = desktop.matches;
            if (pickerHasFocus) {
                (previousDesktopMatch ? trigger : select).focus({ preventScroll: true });
            }
            closeMenu();
        });
        window.addEventListener('resize', () => {
            if (!menu.hidden && desktop.matches) {
                positionMenu();
            }
        });
    }

    document.querySelectorAll('.header-picker').forEach(bindPicker);
})();
