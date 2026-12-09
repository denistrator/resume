const data = {
    header: {
        email: 'denistrators@gmail.com',
        phone: '+38 093 516 7644',
        links: {
            phone: 'tel:+380935167644',
            github: 'https://github.com/denistrator/',
            linkedin: 'https://www.linkedin.com/in/denistrator/',
            djinni: 'https://djinni.co/q/6e7940584a/',
            telegram: 'https://t.me/denistrator'
        },
        pdfBaseName: 'Belevtsov Denis - Resume',
        languageOptions: [
            { code: 'en', name: 'English', isDefault: true },
            { code: 'ru', name: 'Русский' },
            { code: 'uk', name: 'Українська' },
            { code: 'he', name: 'עברית' }
        ],
        name: {
            en: 'Denis',
            ru: 'Денис',
            uk: 'Денис',
            he: 'דניס'
        },
        surname: {
            en: 'Belevtsov',
            ru: 'Белевцов',
            uk: 'Белевцов',
            he: 'בלבצוב'
        },
        role: {
            en: 'Full-Stack Developer',
            ru: 'Full-stack разработчик',
            uk: 'Full-stack розробник',
            he: 'מפתח Full-Stack'
        },
        stack: {
            default: 'Magento 2 · PHP · React · Vue.js'
        },
        summary: {
            en: 'Full-Stack Developer with 10+ years of commercial web development and 10+ years of Magento development. I specialize in Magento 2 and Hyvä, building storefronts, PHP modules, and REST API integrations. Delivered 20+ Magento 2 storefronts and built a shared theme library adopted by 12 stores. Built React interfaces for clients and independent applications with React, Next.js, and Vue.js.',
            ru: 'Full-stack разработчик с 10+ годами коммерческой веб-разработки и 10+ годами разработки на Magento. Специализируюсь на Magento 2 и Hyvä: разрабатываю фронтенд интернет-магазинов, PHP-модули и интеграции через REST API. Реализовал фронтенд для 20+ магазинов на Magento 2 и создал общую библиотеку тем, которую используют 12 магазинов. Создавал интерфейсы на React для клиентов и независимые приложения на React, Next.js и Vue.js.',
            uk: 'Full-stack розробник із 10+ роками комерційної веброзробки та 10+ роками розробки на Magento. Спеціалізуюся на Magento 2 та Hyvä: розробляю фронтенд інтернет-магазинів, PHP-модулі й інтеграції через REST API. Реалізував фронтенд для 20+ магазинів на Magento 2 і створив спільну бібліотеку тем, яку використовують 12 магазинів. Створював інтерфейси на React для клієнтів і незалежні застосунки на React, Next.js і Vue.js.',
            he: 'מפתח Full-Stack עם לפחות 10 שנות ניסיון בפיתוח אתרים מסחרי ולפחות 10 שנות ניסיון בפיתוח על גבי Magento. אני מתמחה ב־Magento\u00a02 וב־Hyvä ומפתח ממשקים לחנויות מקוונות, מודולים ב־PHP ואינטגרציות באמצעות REST API. פיתחתי ממשקים ליותר מ־20 חנויות על גבי Magento\u00a02 ובניתי ספריית ערכות עיצוב משותפת ש־12 חנויות אימצו. בניתי ממשקים ב־React עבור לקוחות ויישומים עצמאיים ב־React, Next.js ו־Vue.js.'
        },
        locationText: {
            en: 'Remote, Odesa, Ukraine',
            ru: 'Удалённо, Одесса, Украина',
            uk: 'Віддалено, Одеса, Україна',
            he: 'עבודה מרחוק, אודסה, אוקראינה'
        },
        skipToContent: {
            en: 'Skip to main content',
            ru: 'Перейти к основному содержанию',
            uk: 'Перейти до основного вмісту',
            he: 'דילוג לתוכן הראשי'
        },
        contactNavAria: {
            en: 'Contact and actions',
            ru: 'Контакты и действия',
            uk: 'Контакти й дії',
            he: 'פרטי קשר ופעולות'
        },
        emailAria: {
            en: 'Email',
            ru: 'Электронная почта',
            uk: 'Електронна пошта',
            he: 'דוא״ל'
        },
        printEmailLabel: {
            en: 'e-mail',
            ru: 'e-mail',
            uk: 'e-mail',
            he: 'דוא״ל'
        },
        copyEmailAria: {
            en: 'Copy email to clipboard',
            ru: 'Копировать email',
            uk: 'Копіювати email',
            he: 'העתקת כתובת הדוא״ל ללוח'
        },
        emailCopied: {
            en: 'Email copied',
            ru: 'Адрес скопирован',
            uk: 'Адресу скопійовано',
            he: 'כתובת הדוא״ל הועתקה'
        },
        phoneLabel: {
            en: 'Phone',
            ru: 'Телефон',
            uk: 'Телефон',
            he: 'טלפון'
        },
        copyPhoneAria: {
            en: 'Copy phone number to clipboard',
            ru: 'Копировать номер телефона',
            uk: 'Копіювати номер телефону',
            he: 'העתקת מספר הטלפון ללוח'
        },
        phoneCopied: {
            en: 'Phone number copied',
            ru: 'Номер телефона скопирован',
            uk: 'Номер телефону скопійовано',
            he: 'מספר הטלפון הועתק'
        },
        githubAria: {
            en: 'GitHub (opens in new tab)',
            ru: 'GitHub (откроется в новой вкладке)',
            uk: 'GitHub (відкриється у новій вкладці)',
            he: 'GitHub (נפתח בלשונית חדשה)'
        },
        githubLabel: {
            en: 'My GitHub page',
            ru: 'Моя страница на GitHub',
            uk: 'Моя сторінка на GitHub',
            he: 'העמוד שלי ב־GitHub'
        },
        linkedinAria: {
            en: 'LinkedIn (opens in new tab)',
            ru: 'LinkedIn (откроется в новой вкладке)',
            uk: 'LinkedIn (відкриється у новій вкладці)',
            he: 'LinkedIn (נפתח בלשונית חדשה)'
        },
        linkedinLabel: {
            en: 'My LinkedIn profile',
            ru: 'Мой профиль в LinkedIn',
            uk: 'Мій профіль у LinkedIn',
            he: 'הפרופיל שלי ב־LinkedIn'
        },
        djinniAria: {
            en: 'Djinni (opens in new tab)',
            ru: 'Djinni (откроется в новой вкладке)',
            uk: 'Djinni (відкриється у новій вкладці)',
            he: 'Djinni (נפתח בלשונית חדשה)'
        },
        djinniLabel: {
            en: 'My Djinni profile',
            ru: 'Мой профиль на Djinni',
            uk: 'Мій профіль на Djinni',
            he: 'הפרופיל שלי ב־Djinni'
        },
        telegramAria: {
            en: 'Telegram (opens in new tab)',
            ru: 'Telegram (откроется в новой вкладке)',
            uk: 'Telegram (відкриється у новій вкладці)',
            he: 'Telegram (נפתח בלשונית חדשה)'
        },
        telegramLabel: {
            en: 'My Telegram',
            ru: 'Мой Telegram',
            uk: 'Мій Telegram',
            he: 'החשבון שלי ב־Telegram'
        },
        pdfAria: {
            en: 'Download resume in PDF',
            ru: 'Скачать резюме в PDF',
            uk: 'Завантажити резюме в PDF',
            he: 'הורדת קורות חיים בפורמט PDF'
        },
        pdfLabel: {
            en: 'Download this resume in PDF',
            ru: 'Загрузить PDF версию этого резюме',
            uk: 'Завантажити PDF версію цього резюме',
            he: 'הורדת קורות החיים האלה בפורמט PDF'
        },
        appearanceLabel: {
            en: 'Appearance',
            ru: 'Оформление',
            uk: 'Оформлення',
            he: 'מראה'
        },
        appearanceSystem: {
            en: 'System',
            ru: 'Системное',
            uk: 'Системне',
            he: 'לפי המערכת'
        },
        appearanceLight: {
            en: 'Light',
            ru: 'Светлое',
            uk: 'Світле',
            he: 'בהיר'
        },
        appearanceDark: {
            en: 'Dark',
            ru: 'Тёмное',
            uk: 'Темне',
            he: 'כהה'
        },
        appearanceOptions: [
            { code: 'system', label: 'header.appearanceSystem', icon: 'desktop', isDefault: true },
            { code: 'light', label: 'header.appearanceLight', icon: 'sun' },
            { code: 'dark', label: 'header.appearanceDark', icon: 'moon' }
        ],
        langAria: {
            en: 'Switch language',
            ru: 'Переключить язык',
            uk: 'Перемкнути мову',
            he: 'החלפת שפה'
        },
        langLoadError: {
            en: 'Could not load the selected language. Try again.',
            ru: 'Не удалось загрузить выбранный язык. Попробуйте ещё раз.',
            uk: 'Не вдалося завантажити вибрану мову. Спробуйте ще раз.',
            he: 'לא ניתן לטעון את השפה שנבחרה. נסו שוב.'
        }
    }
};
