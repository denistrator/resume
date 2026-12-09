const data = {
    experience: {
        title: {
            en: 'Magento Engineering Experience',
            ru: 'Опыт разработки на Magento',
            uk: 'Досвід розробки на Magento',
            he: 'ניסיון בפיתוח ב־Magento'
        },
        items: [
            {
                title: {
                    en: 'Backend and business logic',
                    ru: 'Серверная разработка и бизнес-логика',
                    uk: 'Серверна розробка та бізнес-логіка',
                    he: 'צד השרת ולוגיקה עסקית'
                },
                description: {
                    en: 'Applied dependency injection (DI), plugins, and ViewModels to build custom modules primarily for Magento 2. Integrated services through REST APIs, customized checkout logic in PHP, and diagnosed module issues.',
                    ru: 'Применял внедрение зависимостей (DI), плагины и ViewModels при разработке собственных модулей преимущественно для Magento 2. Подключал сервисы через REST API, дорабатывал логику чекаута на PHP и диагностировал проблемы в модулях.',
                    uk: 'Застосовував впровадження залежностей (DI), плагіни та ViewModels під час розробки власних модулів переважно для Magento 2. Підключав сервіси через REST API, доопрацьовував логіку чекауту на PHP і діагностував проблеми в модулях.',
                    he: 'השתמשתי בהזרקת תלויות (DI), בתוספים וב־ViewModels לפיתוח מודולים מותאמים, בעיקר ל־Magento\u00a02. שילבתי שירותים באמצעות ממשקי REST API, התאמתי את הלוגיקה של השלמת הרכישה ב־PHP ואבחנתי תקלות במודולים.'
                }
            },
            {
                title: {
                    en: 'Storefront architecture',
                    ru: 'Архитектура фронтенда',
                    uk: 'Архітектура фронтенду',
                    he: 'ארכיטקטורת ממשקי חנויות'
                },
                description: {
                    en: 'Structured reusable storefront components around the Magento UI library on Blank and Luma. Shared them across child themes through XML layouts, theme inheritance, and layout fallback, allowing store-specific overrides.',
                    ru: 'Проектировал переиспользуемые компоненты фронтенда на базе Magento UI library в темах Blank и Luma. Применял XML-макеты, наследование тем и fallback макетов, чтобы использовать общие компоненты в дочерних темах и переопределять их для отдельных магазинов.',
                    uk: 'Проєктував компоненти фронтенду для повторного використання на базі Magento UI library у темах Blank і Luma. Застосовував XML-макети, успадкування тем і fallback макетів, щоб використовувати спільні компоненти в дочірніх темах і перевизначати їх для окремих магазинів.',
                    he: 'בניתי רכיבים לשימוש חוזר על בסיס ספריית Magento UI library בתבניות העיצוב Blank ו־Luma. שיתפתי רכיבים בין תבניות נגזרות באמצעות פריסות XML, ירושת תבניות ומנגנון ברירת מחדל לפריסות, כך שניתן היה להחליף אותם בכל חנות לפי הצורך.'
                }
            },
            {
                title: {
                    en: 'Hyvä ecosystem',
                    ru: 'Экосистема Hyvä',
                    uk: 'Екосистема Hyvä',
                    he: 'סביבת הפיתוח של Hyvä'
                },
                description: {
                    en: 'Transitioned storefronts from Luma to Hyvä, built compatibility modules for third-party extensions, and used Hyvä Themes, Hyvä UI, Alpine.js, Tailwind CSS, and Magewire.',
                    ru: 'Переводил фронтенд с Luma на Hyvä, разрабатывал модули совместимости для сторонних расширений и применял Hyvä Themes, Hyvä UI, Alpine.js, Tailwind CSS и Magewire.',
                    uk: 'Переводив фронтенд із Luma на Hyvä, розробляв модулі сумісності для сторонніх розширень і застосовував Hyvä Themes, Hyvä UI, Alpine.js, Tailwind CSS і Magewire.',
                    he: 'העברתי ממשקי חנויות מ־Luma ל־Hyvä ופיתחתי מודולי תאימות להרחבות צד שלישי. עבדתי עם Hyvä Themes, Hyvä UI, Alpine.js, Tailwind CSS ו־Magewire.'
                }
            },
            {
                title: {
                    en: 'Third-party integrations',
                    ru: 'Сторонние интеграции',
                    uk: 'Сторонні інтеграції',
                    he: 'אינטגרציות עם צד שלישי'
                },
                description: {
                    en: 'Customized Mirasvit, Amasty, and Ubertheme extensions for Magento 2. Resolved module conflicts to keep business-critical storefront features working during upgrades.',
                    ru: 'Дорабатывал расширения Mirasvit, Amasty и Ubertheme для Magento 2. Устранял конфликты модулей, чтобы сохранить работу критически важных функций магазинов при обновлениях.',
                    uk: 'Доопрацьовував розширення Mirasvit, Amasty та Ubertheme для Magento 2. Усував конфлікти модулів, щоб зберегти роботу критично важливих функцій магазинів під час оновлень.',
                    he: 'התאמתי את ההרחבות של Mirasvit, Amasty ו־Ubertheme עבור Magento\u00a02. פתרתי התנגשויות בין מודולים כדי שהפונקציות החיוניות לעסק ימשיכו לפעול בחנויות במהלך שדרוגים.'
                }
            },
            {
                title: {
                    en: 'CMS and storefront functionality',
                    ru: 'CMS и функциональность фронтенда',
                    uk: 'CMS і функціональність фронтенду',
                    he: 'ניהול תוכן (CMS) ויכולות בממשקי החנויות'
                },
                description: {
                    en: 'Extended Magento Page Builder with custom content types for marketing teams. Built widgets and UI components, adapted email templates, and customized checkout workflows.',
                    ru: 'Расширял возможности Magento Page Builder, добавляя собственные типы контента для команд маркетинга. Создавал виджеты и компоненты интерфейса, адаптировал шаблоны писем и дорабатывал чекаут.',
                    uk: 'Розширював можливості Magento Page Builder, додаючи власні типи вмісту для маркетингових команд. Створював віджети й компоненти інтерфейсу, адаптував шаблони листів і доопрацьовував чекаут.',
                    he: 'הרחבתי את Magento Page Builder עם סוגי תוכן מותאמים לצוותי שיווק. בניתי וידג׳טים ורכיבי ממשק, התאמתי תבניות דוא״ל והתאמתי תהליכי השלמת רכישה.'
                }
            },
            {
                title: {
                    en: 'Performance engineering',
                    ru: 'Оптимизация производительности',
                    uk: 'Оптимізація продуктивності',
                    he: 'שיפור ביצועים'
                },
                description: {
                    en: 'Evaluated Luma and Hyvä storefront performance with Lighthouse and Core Web Vitals. Modernized legacy frontends, refactored modules, improved rendering performance, and reduced the impact of third-party widgets.',
                    ru: 'Оценивал производительность фронтенда на Luma и Hyvä с помощью Lighthouse и Core Web Vitals. Модернизировал устаревший фронтенд, перерабатывал модули, ускорял отрисовку страниц и снижал влияние сторонних виджетов.',
                    uk: 'Оцінював продуктивність фронтенду на Luma й Hyvä за допомогою Lighthouse і Core Web Vitals. Модернізував застарілий фронтенд, переробляв модулі, пришвидшував відображення сторінок і зменшував вплив сторонніх віджетів.',
                    he: 'הערכתי את הביצועים של ממשקי חנויות המבוססות על Luma ועל Hyvä באמצעות Lighthouse ומדדי Core Web Vitals. עדכנתי ממשקים ותיקים, ארגנתי מחדש קוד במודולים, שיפרתי את מהירות הרינדור וצמצמתי את השפעתם של וידג׳טים מצד שלישי.'
                }
            }
        ]
    }
};
