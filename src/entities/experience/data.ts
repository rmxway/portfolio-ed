import type { ExperienceItem } from '@/types/entities';

export const experienceItems: ExperienceItem[] = [
    {
        id: 'freelance',
        period: '2023 — 2026',
        start: { month: 2, year: 2023 },
        end: { month: 4, year: 2026 },
        company: 'Фриланс',
        role: 'Frontend-разработчик (React / TypeScript)',
        location: 'Москва',
        description: 'Проектирование и разработка SPA, e-commerce платформ и UI-китов с нуля; оптимизация производительности.',
    },
    {
        id: 'askona',
        period: '2020 — 2022',
        start: { month: 10, year: 2020 },
        end: { month: 7, year: 2022 },
        company: 'Askona Tech',
        role: 'Frontend-разработчик (React)',
        location: 'Москва',
        description: 'Высоконагруженный e-commerce портал, разработка UI-кита, менторинг и рефакторинг легаси.',
    },
    {
        id: '585-junior',
        period: '2017 — 2020',
        start: { month: 10, year: 2017 },
        end: { month: 3, year: 2020 },
        company: '585 Holding',
        role: 'Младший разработчик, HTML-верстальщик',
        location: 'Москва',
        description: 'Кроссбраузерная вёрстка, миграция на React, оптимизация скорости загрузки с ~7с до ~1.5с.',
    },
];
