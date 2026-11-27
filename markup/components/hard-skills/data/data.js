const data = {
    ['hard-skills']: {
        title: {
            en: 'Hard Skills',
            ru: 'Навыки',
            uk: 'Навички'
        },
        description: {
            en: 'Know it, use it',
            ru: 'Могу, умею, практикую',
            uk: 'Вмію, практикую'
        },
        groups: [
            {
                title: {default: 'Hyvä'},
                list: [
                    [{default: 'Hyvä Themes and UI'}],
                    [{default: 'Hyvä Compatibility Modules'}],
                    [{default: 'Alpine.js'}],
                    [{default: 'Tailwind CSS'}],
                    [{default: 'Magewire'}]
                ]
            },
            {
                title: {default: 'Magento 2'},
                list: [
                    [{en: 'Custom modules development', ru: 'Разработка модулей', uk: 'Розробка модулів'}],
                    [{en: 'PHP DI, Plugins, ViewModels', ru: 'PHP DI, Плагины, ViewModels', uk: 'PHP DI, Плагіни, ViewModels'}],
                    [{en: 'XML Layouts', ru: 'XML Лейаут', uk: 'XML Розмітка'}],
                    [{default: 'Fallback'}, {en: 'Inheritance system', ru: 'Inheritance система', uk: 'Inheritance система'}],
                    [{default: 'UI lib'}, {default: 'Blank'}, {default: 'Luma'}],
                    [{
                        en: '3rd-party modules customisation <br/> (Mirasvit, Amasty, Ubertheme, etc)',
                        ru: 'Кастомизация сторонних модулей <br/> (Mirasvit, Amasty, Ubertheme, и пр)',
                        uk: 'Кастомізація сторонніх модулів <br/> (Mirasvit, Amasty, Ubertheme тощо)'
                    }],
                    [{en: 'Widgets (widget.xml)', ru: 'Виджеты (widget.xml)', uk: 'Віджети (widget.xml)'}],
                    [{en: 'UI components', ru: 'UI компоненты', uk: 'UI компоненти'}],
                    [{default: 'RequireJS'}, {en: 'JS mixins', ru: 'JS миксины', uk: 'JS міксини'}],
                    [{en: 'Emails customisation', ru: 'Кастомизация писем', uk: 'Кастомізація листів'}],
                    [{en: 'Magento 1 (themes, modules)', ru: 'Magento 1 (темы, модули)', uk: 'Magento 1 (теми, модулі)'}]
                ]
            },
            {
                title: {en: 'Front-end:', ru: 'Фронт-энд:', uk: 'Фронт-енд'},
                list: [
                    [{default: 'JavaScript (ES6+)'}, {default: 'TypeScript'}],
                    [{default: 'React'}, {default: 'Vue.js'}],
                    [{en: 'Accessibility (WCAG)', ru: 'Доступность (WCAG)', uk: 'Доступність (WCAG)'}],
                    [{en: 'RTL Implementation', ru: 'Реализация RTL', uk: 'Реалізація RTL'}],
                    [{default: 'jQuery'}, {default: 'Knockout'}],
                    [{default: 'SVG'}, {default: 'Font Icons'}],
                    [{en: 'Optimization for Google PageSpeed', ru: 'Оптимизация для Google PageSpeed', uk: 'Оптимізація для Google PageSpeed'}]
                ]
            },
            {
                title: {en: 'Back-end:', ru: 'Бэк-энд:', uk: 'Бек-енд'},
                list: [
                    [{default: 'PHP'}, {default: 'Xdebug'}, {
                        en: 'PHP DOM <br/> (parsing & modifying html on server side)',
                        ru: 'PHP DOM <br/> (работа с html dom на стороне сервера)',
                        uk: 'PHP DOM <br/> (робота з html dom на стороні сервера)'
                    }],
                    [{default: 'MySQL'}],
                    [{default: 'REST API'}],
                    [{default: 'Composer'}]
                ]
            },
            {
                title: {en: 'Flow / Build tooling', ru: 'Процессы / Инструменты сборки', uk: 'Процеси / Інструменти збирання'},
                list: [
                    [{default: 'Docker'}, {default: 'DDEV'}],
                    [{default: 'NPM'}, {default: 'Grunt'}, {default: 'Gulp'}, {default: 'Vite'}],
                    [{en: 'Git/GitHub Actions, CI/CD for Hyvä/Tailwind builds', ru: 'Git/GitHub Actions, CI/CD для Hyvä/Tailwind сборок', uk: 'Git/GitHub Actions, CI/CD для Hyvä/Tailwind збірок'}]
                ]
            },
            {
                title: {en: 'Misc:', ru: 'Прочее:', uk: 'Інше'},
                list: [
                    [{default: 'Jira'}],
                    [{default: 'Linux'}, {default: 'MacOS'}, {default: 'Win WSL'}],
                ]
            }
        ]
    }
};
