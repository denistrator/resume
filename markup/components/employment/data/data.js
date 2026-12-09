const data = {
    employment: {
        title: {
            en: 'Work Experience',
            ru: 'Опыт работы',
            uk: 'Досвід роботи',
            he: 'ניסיון תעסוקתי'
        },
        items: [
            {
                title: {
                    en: 'Freelance Developer',
                    ru: 'Фриланс-разработчик',
                    uk: 'Фриланс-розробник',
                    he: 'מפתח עצמאי'
                },
                company: {
                    en: 'Self-employed',
                    ru: 'Самозанятый',
                    uk: 'Самозайнятий',
                    he: 'עצמאי'
                },
                selfEmployed: true,
                startDate: '2026-04',
                startDateLabel: {
                    en: 'April 2026',
                    ru: 'апрель 2026',
                    uk: 'квітень 2026',
                    he: 'אפריל 2026'
                },
                endDate: null,
                present: {
                    en: 'present',
                    ru: 'настоящее время',
                    uk: 'дотепер',
                    he: 'היום'
                },
                highlights: [
                    {
                        en: 'Delivered 9 freelance projects across Magento 2, React.js, and WordPress. Built custom PHP modules and extended Magento 2 storefront features.',
                        ru: 'Реализовал 9 фриланс-проектов с Magento 2, React.js и WordPress. Разрабатывал собственные PHP-модули и расширял возможности фронтенда на Magento 2.',
                        uk: 'Реалізував 9 фриланс-проєктів із Magento 2, React.js і WordPress. Розробляв власні PHP-модулі й розширював можливості фронтенду на Magento 2.',
                        he: 'השלמתי 9 פרויקטים כעצמאי תוך שימוש ב־Magento\u00a02, ב־React.js וב־WordPress. פיתחתי מודולים מותאמים ב־PHP והרחבתי את היכולות של ממשקי חנויות המבוססות על Magento\u00a02.'
                    },
                    {
                        en: 'Built interactive interfaces with React.js and customized WordPress sites to meet client requirements.',
                        ru: 'Создавал интерактивные интерфейсы на React.js и дорабатывал сайты на WordPress под требования клиентов.',
                        uk: 'Створював інтерактивні інтерфейси на React.js і доопрацьовував сайти на WordPress відповідно до вимог клієнтів.',
                        he: 'בניתי ממשקים אינטראקטיביים ב־React.js והתאמתי אתרי WordPress לדרישות הלקוחות.'
                    }
                ]
            },
            {
                title: {
                    en: 'Senior Magento 2 Developer',
                    ru: 'Senior Magento 2 разработчик',
                    uk: 'Senior Magento 2 розробник',
                    he: 'מפתח Magento\u00a02 בכיר'
                },
                company: {
                    en: 'StudioRaz',
                    ru: 'StudioRaz',
                    uk: 'StudioRaz',
                    he: 'StudioRaz'
                },
                location: {
                    en: 'Israel',
                    ru: 'Израиль',
                    uk: 'Ізраїль',
                    he: 'ישראל'
                },
                startDate: '2017-04',
                endDate: '2026-04',
                startDateLabel: {
                    en: 'April 2017',
                    ru: 'апрель 2017',
                    uk: 'квітень 2017',
                    he: 'אפריל 2017'
                },
                endDateLabel: {
                    en: 'April 2026',
                    ru: 'апрель 2026',
                    uk: 'квітень 2026',
                    he: 'אפריל 2026'
                },
                highlights: [
                    {
                        en: 'Designed a shared Magento 2 theme library with 50+ reusable components, adopted by 12 storefronts. It cut storefront setup from 2 months to 2 weeks and reduced end-to-end launch time by 40% across 12+ projects.',
                        ru: 'Спроектировал общую библиотеку тем Magento 2 с 50+ переиспользуемыми компонентами, которую внедрили в 12 магазинах. Библиотека сократила время настройки интернет-магазина с 2 месяцев до 2 недель, а полный срок запуска 12+ проектов — на 40%.',
                        uk: 'Спроєктував спільну бібліотеку тем Magento 2 з 50+ компонентами для повторного використання, яку впровадили у 12 магазинах. Бібліотека скоротила час налаштування інтернет-магазину з 2 місяців до 2 тижнів, а повний строк запуску 12+ проєктів — на 40%.',
                        he: 'תכננתי ספריית תבניות עיצוב משותפת ל־Magento\u00a02, ובה לפחות 50 רכיבים לשימוש חוזר. הספרייה אומצה ב־12 חנויות, קיצרה את זמן הקמתה של חנות מחודשיים לשבועיים וצמצמה את משך ההשקה הכולל ב־40% ב־12 פרויקטים לפחות.'
                    },
                    {
                        en: 'Developed 30+ custom PHP modules for Magento 2. Implemented business rules, integrated third-party services via REST APIs, and customized checkout logic and storefront flows.',
                        ru: 'Разработал 30+ собственных PHP-модулей для Magento 2. Реализовывал бизнес-логику, подключал сторонние сервисы через REST API и дорабатывал чекаут и сценарии работы фронтенда.',
                        uk: 'Розробив 30+ власних PHP-модулів для Magento 2. Реалізовував бізнес-логіку, підключав сторонні сервіси через REST API й доопрацьовував чекаут і сценарії роботи фронтенду.',
                        he: 'פיתחתי לפחות 30 מודולים מותאמים ב־PHP עבור Magento\u00a02. יישמתי כללים עסקיים, שילבתי שירותי צד שלישי באמצעות ממשקי REST API והתאמתי את הלוגיקה של השלמת הרכישה ואת תהליכי השימוש בחנות.'
                    },
                    {
                        en: 'Owned frontend architecture decisions, reviewed code, and set team standards for storefront performance.',
                        ru: 'Отвечал за архитектурные решения по фронтенду, проверял код и устанавливал для команды требования к производительности интернет-магазинов.',
                        uk: 'Відповідав за архітектурні рішення щодо фронтенду, перевіряв код і встановлював для команди вимоги до продуктивності інтернет-магазинів.',
                        he: 'הייתי אחראי להחלטות הארכיטקטורה של צד הלקוח, סקרתי קוד וקבעתי לצוות תקני ביצועים לממשקי החנויות.'
                    }
                ]
            },
            {
                title: {
                    en: 'Freelance Developer',
                    ru: 'Фриланс-разработчик',
                    uk: 'Фриланс-розробник',
                    he: 'מפתח עצמאי'
                },
                company: {
                    en: 'Self-employed',
                    ru: 'Самозанятый',
                    uk: 'Самозайнятий',
                    he: 'עצמאי'
                },
                selfEmployed: true,
                startDate: '2015',
                endDate: '2017-04',
                endDateLabel: {
                    en: 'April 2017',
                    ru: 'апрель 2017',
                    uk: 'квітень 2017',
                    he: 'אפריל 2017'
                },
                highlights: [
                    {
                        en: 'Contributed to 9 client projects, building interactive website features with vanilla JavaScript.',
                        ru: 'Участвовал в 9 клиентских проектах и создавал интерактивные элементы сайтов на чистом JavaScript.',
                        uk: 'Долучився до 9 клієнтських проєктів і створював інтерактивні елементи сайтів на чистому JavaScript.',
                        he: 'השתתפתי ב־9 פרויקטים ללקוחות, שבהם פיתחתי יכולות אינטראקטיביות באתרים באמצעות JavaScript ללא ספריות או מסגרות עבודה.'
                    },
                    {
                        en: 'Connected Angular views and user interactions to application data while building application interfaces.',
                        ru: 'Связывал представления Angular и действия пользователей с данными при разработке интерфейсов приложений.',
                        uk: 'Пов’язував представлення Angular і дії користувачів із даними під час розробки інтерфейсів застосунків.',
                        he: 'במסגרת פיתוח ממשקי יישומים קישרתי את התצוגות ב־Angular ואת פעולות המשתמשים לנתוני היישום.'
                    }
                ]
            }
        ]
    }
};
