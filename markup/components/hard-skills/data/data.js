const data = {
    ['hard-skills']: {
        title: {
            en: 'Technical Skills',
            ru: 'Технические навыки',
            uk: 'Технічні навички'
        },
        groups: [
            {
                title: {default: 'Magento'},
                list: [
                    [{
                        en: 'Magento 2 module development',
                        ru: 'Разработка модулей Magento 2',
                        uk: 'Розробка модулів Magento 2'
                    }],
                    [{
                        en: 'Dependency injection (DI), plugins and view models',
                        ru: 'Внедрение зависимостей (DI), плагины и модели представления',
                        uk: 'Впровадження залежностей (DI), плагіни та моделі представлення'
                    }],
                    [{
                        en: 'XML layouts, theme inheritance and fallback',
                        ru: 'XML-макеты, наследование тем и механизм fallback',
                        uk: 'XML-макети, успадкування тем і механізм fallback'
                    }],
                    [{default: 'Magento UI library, Blank, Luma'}],
                    [{
                        en: 'Extension customization (Mirasvit, Amasty, Ubertheme)',
                        ru: 'Доработка расширений Mirasvit, Amasty и Ubertheme',
                        uk: 'Доопрацювання розширень Mirasvit, Amasty та Ubertheme'
                    }],
                    [{
                        en: 'Widgets, UI components and email templates',
                        ru: 'Виджеты, компоненты интерфейса и шаблоны писем',
                        uk: 'Віджети, компоненти інтерфейсу та шаблони листів'
                    }],
                    [{default: 'RequireJS'}, {en: 'JavaScript mixins', ru: 'Миксины JavaScript', uk: 'Домішки JavaScript'}],
                    [{en: 'Magento 1 themes and modules', ru: 'Темы и модули Magento 1', uk: 'Теми й модулі Magento 1'}]
                ]
            },
            {
                title: {en: 'Backend development', ru: 'Серверная разработка', uk: 'Серверна розробка'},
                list: [
                    [{default: 'PHP'}, {default: 'MySQL'}, {default: 'REST API'}],
                    [{default: 'Composer'}, {default: 'Xdebug'}, {default: 'PHP DOM'}]
                ]
            },
            {
                title: {default: 'Hyvä'},
                list: [
                    [{default: 'Hyvä Themes'}, {default: 'Hyvä UI'}],
                    [{
                        en: 'Hyvä compatibility modules',
                        ru: 'Модули совместимости с Hyvä',
                        uk: 'Модулі сумісності з Hyvä'
                    }],
                    [{default: 'Alpine.js'}, {default: 'Tailwind CSS'}, {default: 'Magewire'}]
                ]
            },
            {
                title: {en: 'Frontend development', ru: 'Фронтенд-разработка', uk: 'Фронтенд-розробка'},
                list: [
                    [{default: 'JavaScript (ES6+)'}, {default: 'TypeScript'}],
                    [{default: 'React'}, {default: 'Vue.js'}, {default: 'jQuery'}, {default: 'Knockout.js'}],
                    [{
                        en: 'Web accessibility (WCAG) and right-to-left (RTL) layouts',
                        ru: 'Веб-доступность (WCAG) и интерфейсы с письмом справа налево (RTL)',
                        uk: 'Вебдоступність (WCAG) та інтерфейси з письмом справа наліво (RTL)'
                    }],
                    [{default: 'SVG'}, {en: 'Icon fonts', ru: 'Иконочные шрифты', uk: 'Іконкові шрифти'}],
                    [{default: 'Google PageSpeed Insights'}, {default: 'Core Web Vitals'}]
                ]
            },
            {
                title: {
                    en: 'Development and build tools',
                    ru: 'Инструменты разработки и сборки',
                    uk: 'Інструменти розробки та збирання'
                },
                list: [
                    [{default: 'Docker'}, {default: 'DDEV'}],
                    [{default: 'Vite'}, {default: 'npm'}, {default: 'Gulp'}, {default: 'Grunt'}],
                    [{default: 'Git'}, {default: 'GitHub Actions (CI/CD)'}],
                    [{default: 'Jira'}, {default: 'Linux'}, {default: 'macOS'}, {default: 'Windows (WSL)'}]
                ]
            }
        ]
    }
};
