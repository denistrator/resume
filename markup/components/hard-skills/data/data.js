const data = {
    'hard-skills': {
        title: {
            en: 'Skills',
            ru: 'Навыки',
            uk: 'Навички'
        },
        groups: [
            {
                title: { default: 'Magento 2 (Adobe Commerce)' },
                list: [
                    [
                        {
                            en: 'Magento 2 themes and custom modules',
                            ru: 'Темы и собственные модули Magento 2',
                            uk: 'Теми й власні модулі Magento 2'
                        }
                    ],
                    [
                        {
                            en: 'Dependency injection (DI), plugins, ViewModels',
                            ru: 'Внедрение зависимостей (DI), плагины, ViewModels',
                            uk: 'Впровадження залежностей (DI), плагіни, ViewModels'
                        }
                    ],
                    [
                        {
                            en: 'XML layouts, theme inheritance and fallback',
                            ru: 'XML-макеты, наследование тем и механизм fallback',
                            uk: 'XML-макети, успадкування тем і механізм fallback'
                        }
                    ],
                    [{ default: 'Magento UI library' }, { default: 'Blank' }, { default: 'Luma' }],
                    [
                        {
                            en: 'Page Builder, widgets, UI components and email templates',
                            ru: 'Page Builder, виджеты, компоненты интерфейса и шаблоны писем',
                            uk: 'Page Builder, віджети, компоненти інтерфейсу та шаблони листів'
                        }
                    ],
                    [
                        {
                            en: 'Checkout customization and extension integration',
                            ru: 'Доработка чекаута и интеграция расширений',
                            uk: 'Доопрацювання чекауту та інтеграція розширень'
                        }
                    ],
                    [{ default: 'Mirasvit' }, { default: 'Amasty' }, { default: 'Ubertheme' }],
                    [
                        { default: 'RequireJS' },
                        {
                            en: 'JavaScript mixins',
                            ru: 'Миксины JavaScript',
                            uk: 'Міксини JavaScript'
                        }
                    ]
                ]
            },
            {
                title: { default: 'Hyvä' },
                list: [
                    [{ default: 'Hyvä Themes' }, { default: 'Hyvä UI' }],
                    [
                        {
                            en: 'Compatibility modules and Luma-to-Hyvä migrations',
                            ru: 'Модули совместимости и переход с Luma на Hyvä',
                            uk: 'Модулі сумісності й перехід із Luma на Hyvä'
                        }
                    ],
                    [{ default: 'Alpine.js' }, { default: 'Tailwind CSS' }, { default: 'Magewire' }]
                ]
            },
            {
                title: {
                    en: 'Programming languages',
                    ru: 'Языки программирования',
                    uk: 'Мови програмування'
                },
                list: [[{ default: 'PHP' }, { default: 'JavaScript (ES6+)' }, { default: 'TypeScript' }]]
            },
            {
                title: {
                    en: 'Backend engineering',
                    ru: 'Серверная разработка',
                    uk: 'Серверна розробка'
                },
                list: [
                    [{ default: 'REST API' }, { default: 'Node.js' }, { default: 'MySQL' }, { default: 'PHP DOM' }],
                    [
                        {
                            en: 'Object-oriented programming (OOP) and business logic',
                            ru: 'Объектно-ориентированное программирование (ООП) и бизнес-логика',
                            uk: 'Об’єктно-орієнтоване програмування (ООП) і бізнес-логіка'
                        }
                    ]
                ]
            },
            {
                title: {
                    en: 'Architecture and code quality',
                    ru: 'Архитектура и качество кода',
                    uk: 'Архітектура та якість коду'
                },
                list: [
                    [
                        {
                            en: 'Modular architecture and reusable components',
                            ru: 'Модульная архитектура и переиспользуемые компоненты',
                            uk: 'Модульна архітектура й повторне використання компонентів'
                        }
                    ],
                    [
                        {
                            en: 'Code review, debugging and regression checks',
                            ru: 'Ревью кода, отладка и проверки на регрессии',
                            uk: 'Рев’ю коду, налагодження та перевірки на регресії'
                        }
                    ]
                ]
            },
            {
                title: {
                    en: 'Performance engineering',
                    ru: 'Оптимизация производительности',
                    uk: 'Оптимізація продуктивності'
                },
                list: [
                    [{ default: 'Core Web Vitals' }, { default: 'Lighthouse' }],
                    [{ default: 'Google PageSpeed Insights' }],
                    [
                        {
                            en: 'Rendering optimization and legacy frontend refactoring',
                            ru: 'Оптимизация отрисовки и рефакторинг устаревшего фронтенда',
                            uk: 'Оптимізація відображення сторінок і рефакторинг застарілого фронтенду'
                        }
                    ]
                ]
            },
            {
                title: {
                    en: 'Frontend and CMS',
                    ru: 'Фронтенд и CMS',
                    uk: 'Фронтенд і CMS'
                },
                list: [
                    [{ default: 'React.js' }, { default: 'Next.js' }, { default: 'Vue.js' }],
                    [{ default: 'WordPress' }, { default: 'WooCommerce' }],
                    [{ default: 'jQuery' }, { default: 'Knockout.js' }],
                    [{ en: 'Semantic HTML', ru: 'Семантический HTML', uk: 'Семантичний HTML' }, { default: 'CSS' }]
                ]
            },
            {
                title: {
                    en: 'UI and accessibility',
                    ru: 'Интерфейсы и доступность',
                    uk: 'Інтерфейси й доступність'
                },
                list: [
                    [
                        {
                            en: 'Responsive layouts and web accessibility (WCAG)',
                            ru: 'Адаптивная вёрстка и веб-доступность (WCAG)',
                            uk: 'Адаптивна верстка й вебдоступність (WCAG)'
                        }
                    ],
                    [
                        { default: 'SVG' },
                        { en: 'Icon fonts', ru: 'Иконочные шрифты', uk: 'Іконкові шрифти' },
                        {
                            en: 'RTL layouts',
                            ru: 'Интерфейсы с письмом справа налево (RTL)',
                            uk: 'Інтерфейси з письмом справа наліво (RTL)'
                        }
                    ]
                ]
            },
            {
                title: {
                    en: 'AI-assisted engineering',
                    ru: 'Разработка с поддержкой ИИ',
                    uk: 'Розробка за підтримки ШІ'
                },
                list: [
                    [{ default: 'Codex' }, { default: 'Model Context Protocol (MCP)' }],
                    [
                        {
                            en: 'AI-assisted planning, refactoring and code analysis',
                            ru: 'Планирование, рефакторинг и анализ кода с помощью ИИ',
                            uk: 'Планування, рефакторинг і аналіз коду за допомогою ШІ'
                        }
                    ]
                ]
            },
            {
                title: {
                    en: 'Development and build tools',
                    ru: 'Инструменты разработки и сборки',
                    uk: 'Інструменти розробки та збирання'
                },
                list: [
                    [{ default: 'Git' }, { default: 'GitHub Actions (CI/CD)' }],
                    [{ default: 'Docker' }, { default: 'DDEV' }, { default: 'Composer' }, { default: 'Xdebug' }],
                    [
                        { default: 'Vite' },
                        { default: 'npm' },
                        { default: 'Gulp' },
                        { default: 'Grunt' },
                        { default: 'Sass (SCSS)' }
                    ],
                    [{ default: 'Jira' }, { default: 'Linux' }, { default: 'macOS' }, { default: 'Windows (WSL)' }]
                ]
            }
        ]
    }
};
