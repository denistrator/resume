const data = {
    'hard-skills': {
        title: {
            en: 'Skills',
            ru: 'Навыки',
            uk: 'Навички',
            he: 'כישורים'
        },
        groups: [
            {
                title: { default: 'Magento 2 (Adobe Commerce)' },
                list: [
                    [
                        {
                            en: 'Magento 2 themes and custom modules',
                            ru: 'Темы и собственные модули Magento 2',
                            uk: 'Теми й власні модулі Magento 2',
                            he: 'ערכות עיצוב ומודולים מותאמים אישית ל־Magento\u00a02'
                        }
                    ],
                    [
                        {
                            en: 'Dependency injection (DI), plugins, ViewModels',
                            ru: 'Внедрение зависимостей (DI), плагины, ViewModels',
                            uk: 'Впровадження залежностей (DI), плагіни, ViewModels',
                            he: 'הזרקת תלויות (DI), מנגנון ה־Plugins ו־ViewModels'
                        }
                    ],
                    [
                        {
                            en: 'XML layouts, theme inheritance and fallback',
                            ru: 'XML-макеты, наследование тем и механизм fallback',
                            uk: 'XML-макети, успадкування тем і механізм fallback',
                            he: 'פריסות XML, ירושה בין ערכות עיצוב ומנגנון fallback'
                        }
                    ],
                    [{ default: 'Magento UI library' }, { default: 'Blank' }, { default: 'Luma' }],
                    [
                        {
                            en: 'Page Builder, widgets, UI components and email templates',
                            ru: 'Page Builder, виджеты, компоненты интерфейса и шаблоны писем',
                            uk: 'Page Builder, віджети, компоненти інтерфейсу та шаблони листів',
                            he: 'Page Builder, וידג׳טים, רכיבי ממשק ותבניות דוא״ל'
                        }
                    ],
                    [
                        {
                            en: 'Checkout customization and extension integration',
                            ru: 'Доработка чекаута и интеграция расширений',
                            uk: 'Доопрацювання чекауту та інтеграція розширень',
                            he: 'התאמת תהליכי קופה ושילוב הרחבות'
                        }
                    ],
                    [{ default: 'Mirasvit' }, { default: 'Amasty' }, { default: 'Ubertheme' }],
                    [
                        { default: 'RequireJS' },
                        {
                            en: 'JavaScript mixins',
                            ru: 'Миксины JavaScript',
                            uk: 'Міксини JavaScript',
                            he: 'מיקסינים ב־JavaScript'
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
                            uk: 'Модулі сумісності й перехід із Luma на Hyvä',
                            he: 'מודולי תאימות ומעבר מ־Luma ל־Hyvä'
                        }
                    ],
                    [{ default: 'Alpine.js' }, { default: 'Tailwind CSS' }, { default: 'Magewire' }]
                ]
            },
            {
                title: {
                    en: 'Programming languages',
                    ru: 'Языки программирования',
                    uk: 'Мови програмування',
                    he: 'שפות תכנות'
                },
                list: [[{ default: 'PHP' }, { default: 'JavaScript (ES6+)' }, { default: 'TypeScript' }]]
            },
            {
                title: {
                    en: 'Backend engineering',
                    ru: 'Серверная разработка',
                    uk: 'Серверна розробка',
                    he: 'פיתוח צד שרת'
                },
                list: [
                    [{ default: 'REST API' }, { default: 'Node.js' }, { default: 'MySQL' }, { default: 'PHP DOM' }],
                    [
                        {
                            en: 'Object-oriented programming (OOP) and business logic',
                            ru: 'Объектно-ориентированное программирование (ООП) и бизнес-логика',
                            uk: 'Об’єктно-орієнтоване програмування (ООП) і бізнес-логіка',
                            he: 'תכנות מונחה עצמים (OOP) ולוגיקה עסקית'
                        }
                    ]
                ]
            },
            {
                title: {
                    en: 'Architecture and code quality',
                    ru: 'Архитектура и качество кода',
                    uk: 'Архітектура та якість коду',
                    he: 'ארכיטקטורה ואיכות קוד'
                },
                list: [
                    [
                        {
                            en: 'Modular architecture and reusable components',
                            ru: 'Модульная архитектура и переиспользуемые компоненты',
                            uk: 'Модульна архітектура й повторне використання компонентів',
                            he: 'ארכיטקטורה מודולרית ורכיבים לשימוש חוזר'
                        }
                    ],
                    [
                        {
                            en: 'Code review, debugging and regression checks',
                            ru: 'Ревью кода, отладка и проверки на регрессии',
                            uk: 'Рев’ю коду, налагодження та перевірки на регресії',
                            he: 'סקירת קוד, איתור תקלות ובדיקות רגרסיה'
                        }
                    ]
                ]
            },
            {
                title: {
                    en: 'Performance engineering',
                    ru: 'Оптимизация производительности',
                    uk: 'Оптимізація продуктивності',
                    he: 'אופטימיזציה של ביצועים'
                },
                list: [
                    [{ default: 'Core Web Vitals' }, { default: 'Lighthouse' }],
                    [{ default: 'Google PageSpeed Insights' }],
                    [
                        {
                            en: 'Rendering optimization and legacy frontend refactoring',
                            ru: 'Оптимизация отрисовки и рефакторинг устаревшего фронтенда',
                            uk: 'Оптимізація відображення сторінок і рефакторинг застарілого фронтенду',
                            he: 'שיפור ביצועי הרינדור וארגון מחדש של קוד ותיק בצד הלקוח'
                        }
                    ]
                ]
            },
            {
                title: {
                    en: 'Frontend and CMS',
                    ru: 'Фронтенд и CMS',
                    uk: 'Фронтенд і CMS',
                    he: 'פיתוח צד לקוח ומערכות CMS'
                },
                list: [
                    [{ default: 'React.js' }, { default: 'Next.js' }, { default: 'Vue.js' }],
                    [{ default: 'WordPress' }, { default: 'WooCommerce' }],
                    [{ default: 'jQuery' }, { default: 'Knockout.js' }],
                    [
                        { en: 'Semantic HTML', ru: 'Семантический HTML', uk: 'Семантичний HTML', he: 'HTML סמנטי' },
                        { default: 'CSS' }
                    ]
                ]
            },
            {
                title: {
                    en: 'UI and accessibility',
                    ru: 'Интерфейсы и доступность',
                    uk: 'Інтерфейси й доступність',
                    he: 'ממשקי משתמש ונגישות'
                },
                list: [
                    [
                        {
                            en: 'Responsive layouts and web accessibility (WCAG)',
                            ru: 'Адаптивная вёрстка и веб-доступность (WCAG)',
                            uk: 'Адаптивна верстка й вебдоступність (WCAG)',
                            he: 'פריסות רספונסיביות ונגישות אתרים (WCAG)'
                        }
                    ],
                    [
                        { default: 'SVG' },
                        { en: 'Icon fonts', ru: 'Иконочные шрифты', uk: 'Іконкові шрифти', he: 'גופני אייקונים' },
                        {
                            en: 'RTL layouts',
                            ru: 'Интерфейсы с письмом справа налево (RTL)',
                            uk: 'Інтерфейси з письмом справа наліво (RTL)',
                            he: 'פריסות מימין לשמאל (RTL)'
                        }
                    ]
                ]
            },
            {
                title: {
                    en: 'AI-assisted engineering',
                    ru: 'Разработка с поддержкой ИИ',
                    uk: 'Розробка за підтримки ШІ',
                    he: 'פיתוח בסיוע בינה מלאכותית'
                },
                list: [
                    [{ default: 'Codex' }, { default: 'Model Context Protocol (MCP)' }],
                    [
                        {
                            en: 'AI-assisted planning, refactoring and code analysis',
                            ru: 'Планирование, рефакторинг и анализ кода с помощью ИИ',
                            uk: 'Планування, рефакторинг і аналіз коду за допомогою ШІ',
                            he: 'תכנון, רפקטורינג וניתוח קוד בסיוע בינה מלאכותית'
                        }
                    ]
                ]
            },
            {
                title: {
                    en: 'Development and build tools',
                    ru: 'Инструменты разработки и сборки',
                    uk: 'Інструменти розробки та збирання',
                    he: 'כלי פיתוח ובנייה'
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
