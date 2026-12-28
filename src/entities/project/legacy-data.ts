import type { LegacyProject } from '@/types/entities';

export const legacyProjects: LegacyProject[] = [
    {
        id: 'medanketa',
        title: 'Medanketa',
        subtitle: 'Медицинские анкеты и аналитика',
        description: 'Список и прохождение анкет, статистика, шаблоны и справочники. Интеграция API, оптимизация загрузки и рефакторинг.',
        stack: ['React', 'TypeScript', 'Vite', 'TanStack Query', 'styled-components', 'ESLint', 'Prettier'],
        kind: 'commercial',
        githubUrl: 'https://github.com/rmxway/medanketa',
        demoUrl: 'https://medanketa.com/',
        accent: 'purple',
        previewImage: './img/medanketa.jpg',
    },
    {
        id: 'green-shop',
    },
    {
        id: 'askona',
        title: 'Askona',
        subtitle: 'Аскона Тех — разработка и поддержка сайта',
        description: 'Каталог, фильтры, карточка товара, подборщики, UI Kit, менторинг фронтенда, Agile/Scrum и ускорение загрузки страниц.',
        stack: ['React', 'TypeScript', 'UI Kit', 'Адаптивная вёрстка'],
        kind: 'commercial',
        demoUrl: 'https://www.askona.ru/',
        accent: 'cyan',
        previewImage: './img/askona.jpg',
    },
    {
        id: 'diving-center',
    },
    {
        id: 'sokolinayaohota',
    },
    {
        id: 'simpletrading',
    },
    /* {
         id: 'stories',
         title: 'Stories',
         subtitle: 'Виджет историй в духе мессенджеров и соцсетей',
         description:
             'Демо виджета историй в стиле соцсетей: превью с кольцом прогресса, полноэкранный просмотр с автопереключением, навигация по тапам и клавиатуре, двухпальцевый zoom активной истории, режим просмотра зрителей и запоминание просмотренных в localStorage. Настроил ESLint/Prettier, написал README с инструкцией по запуску — код готов к передаче в команду.',
         stack: ['Next.js', 'TypeScript', 'styled-components', 'Framer Motion', 'ESLint', 'Prettier'],
         kind: 'pet',
         githubUrl: 'https://github.com/rmxway/stories',
         demoUrl: 'https://stories-widget.vercel.app/',
         accent: 'violet',
         previewImage: './img/stories.jpg',
     },  */
    {
        id: 'react-notes',
        title: 'React Notes',
        subtitle: 'Заметки и задачи на FSD',
        description: 'CRUD заметок, фильтры, сортировка, оптимистичные обновления React Query, NextAuth и Firestore. FSD-архитектура для масштабирования.',
        stack: ['Next.js 14', 'TypeScript', 'FSD', 'styled-components', 'Redux Toolkit', 'TanStack Query', 'NextAuth', 'Vitest', 'Framer Motion', 'ESLint', 'Prettier'],
        kind: 'pet',
        githubUrl: 'https://github.com/rmxway/react-notes',
        demoUrl: 'https://react-notes-service.vercel.app',
        accent: 'indigo',
        previewImage: './img/notes.jpg',
    },
    {
        id: 'itguru-test',
        title: 'Products table',
        subtitle: 'Тестовое задание от itGuru',
        description:
            'Авторизация DummyJSON, таблица товаров с пагинацией, поиск, сортировка, оптимистичное добавление в кэш React Query. React Hook Form + Yup: валидация форм с обработкой ошибок и состояний загрузки',
        info: 'login: emilys, password: emilyspass',
        stack: ['React 19', 'TypeScript', 'Vite 7', 'TanStack Query', 'axios', 'React Hook Form', 'Yup'],
        kind: 'test',
        githubUrl: 'https://github.com/rmxway/itguru-test',
        demoUrl: 'https://rmxway.github.io/itguru-test/',
        accent: 'sky',
        previewImage: './img/itguru.jpg',
    },
    {
        id: 'zoloto585',
        title: 'Золото 585',
        subtitle: 'Холдинг 585 — ювелирный ритейл',
        description: 'От вёрстки до React: формы с валидацией, каталоги, карточки товаров, рефакторинг и оптимизация скорости загрузки.',
        stack: ['React', 'Webpack', 'SCSS', 'Формы и валидация'],
        kind: 'commercial',
        demoUrl: 'https://zoloto585.ru/',
        accent: 'yellow',
        previewImage: './img/gold.jpg',
    },
];
