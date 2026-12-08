'use strict';

const canonicalUrl = 'https://denistrator.github.io/resume/';
const imageUrl = new URL('favicon/favicon-512-512.png', canonicalUrl).href;

function english(value) {
    return value.en ?? value.default;
}

function personDetails(header) {
    return {
        name: `${header.name.en} ${header.surname.en}`,
        jobTitle: header.role.en,
        description: header.summary.en,
    };
}

function skillGroups(data) {
    return data['hard-skills'].groups.map(({ title, list }) => ({
        name: english(title),
        skills: list.flat().map(english),
    }));
}

function profilePage(data) {
    const { header, head, employment, languages } = data;

    return {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        url: canonicalUrl,
        name: head.title.en,
        description: head.description.en,
        inLanguage: 'en',
        mainEntity: {
            '@type': 'Person',
            '@id': `${canonicalUrl}#denis-belevtsov`,
            url: canonicalUrl,
            ...personDetails(header),
            sameAs: [header.links.github, header.links.linkedin, header.links.djinni],
            knowsAbout: skillGroups(data).flatMap(({ skills }) => skills),
            knowsLanguage: languages.items.map(({ name, level, code }) => ({
                '@type': 'Language',
                name: name.en,
                alternateName: code,
                description: level.en,
            })),
            hasOccupation: employment.items.map((job) => ({
                '@type': 'Role',
                startDate: job.startDate,
                endDate: job.endDate ?? undefined,
                hasOccupation: {
                    '@type': 'Occupation',
                    name: job.title.en,
                    description: job.highlights?.map(english).join(' '),
                },
            })),
            worksFor: employment.items
                .filter((job) => !job.selfEmployed)
                .map((job) => ({
                    '@type': 'OrganizationRole',
                    roleName: job.title.en,
                    startDate: job.startDate,
                    endDate: job.endDate ?? undefined,
                    worksFor: {
                        '@type': 'Organization',
                        name: job.company.en,
                        location: job.location?.en,
                    },
                })),
        },
    };
}

function llmsText(data) {
    const { header, employment, languages, education } = data;
    const person = personDetails(header);
    const date = (job, field) => job[`${field}Label`]?.en ?? job[field];
    const jobs = employment.items.flatMap((job) => [
        `- ${job.title.en} — ${job.company.en}${job.location ? `, ${job.location.en}` : ''} (${date(job, 'startDate')} – ${date(job, 'endDate') ?? job.present.en})`,
        ...(job.highlights ?? []).map((item) => `  - ${item.en}`),
    ]);

    return [
        `# ${person.name} — ${person.jobTitle}`,
        '',
        `> ${person.description}`,
        '',
        `## ${english(employment.title)}`,
        ...jobs,
        '',
        ...['achievements', 'experience', 'soft-skills', 'full-stack', 'ai-engineering'].flatMap((key) => {
            const { title, items } = data[key];
            return [
                `## ${english(title)}`,
                ...items.map(({ title, description }) => `- ${english(title)}: ${english(description)}`),
                '',
            ];
        }),
        `## ${english(data['hard-skills'].title)}`,
        ...skillGroups(data).map(({ name, skills }) => `- ${name}: ${skills.join('; ')}`),
        '',
        `## ${english(languages.title)}`,
        ...languages.items.map(({ name, level }) => `- ${name.en}: ${level.en}`),
        ...languages.items.flatMap(({ toefl }) =>
            toefl ? [`- ${english(toefl.title)} — ${english(toefl.dateLabel)}`] : [],
        ),
        '',
        `## ${english(education.title)}`,
        `- ${english(education.degree)} — ${english(education.location)} (${english(education.graduationYear)})`,
        '',
        '## Resume and profiles',
        `- [Canonical resume](${canonicalUrl})`,
        ...languages.items.map(({ name, code }) => {
            const path = `media/${header.pdfBaseName}-${code}.pdf`;
            return `- [${name.en} PDF](${new URL(path, canonicalUrl).href})`;
        }),
        `- [LinkedIn](${header.links.linkedin})`,
        `- [GitHub](${header.links.github})`,
        `- [Djinni](${header.links.djinni})`,
        '',
    ].join('\n');
}

module.exports = { canonicalUrl, imageUrl, profilePage, llmsText };
