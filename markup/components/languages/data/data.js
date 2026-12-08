const data = {
    languages: {
        title: {
            en: 'Languages',
            ru: 'Языки',
            uk: 'Мови'
        },
        items: [
            {
                code: 'en',
                name: { en: 'English', ru: 'Английский', uk: 'Англійська' },
                level: { en: 'C1 (Advanced)', ru: 'C1 (продвинутый уровень)', uk: 'C1 (просунутий рівень)' },
                toefl: {
                    title: {
                        default: 'TOEFL iBT: 90/120'
                    },
                    date: '2026-06-27',
                    dateLabel: {
                        en: 'June 27, 2026',
                        ru: '27 июня 2026',
                        uk: '27 червня 2026'
                    },
                    sections: [
                        {
                            name: { en: 'Reading', ru: 'Чтение', uk: 'Читання' },
                            score: 4.5,
                            percent: 75
                        },
                        {
                            name: { en: 'Listening', ru: 'Аудирование', uk: 'Аудіювання' },
                            score: 5.5,
                            percent: 92
                        },
                        {
                            name: { en: 'Speaking', ru: 'Говорение', uk: 'Говоріння' },
                            score: 4,
                            percent: 67
                        },
                        {
                            name: { en: 'Writing', ru: 'Письмо', uk: 'Письмо' },
                            score: 3,
                            percent: 50
                        }
                    ]
                }
            },
            {
                code: 'uk',
                name: { en: 'Ukrainian', ru: 'Украинский', uk: 'Українська' },
                level: { en: 'Native', ru: 'Родной', uk: 'Рідна' }
            },
            {
                code: 'ru',
                name: { en: 'Russian', ru: 'Русский', uk: 'Російська' },
                level: { en: 'Native', ru: 'Родной', uk: 'Рідна' }
            }
        ]
    }
};
