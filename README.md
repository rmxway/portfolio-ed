# Портфолио

Портфолио на Vite / React: первый экран, проекты, раздел «Обо мне», технологии, опыт и контакты. Переключение темы dark / light. 

## Структура проекта

Слои [FSD](https://feature-sliced.design/), которые использует текущая главная: `pages` → `widgets` → `entities` → `shared`.

```
src/
├── pages/                        # композиция страниц
│   └── home-new/ui/HomePage.tsx  # текущая версия
├── widgets/                      # крупные секции лендинга
│   ├── Header/, Hero/            # навигация и первый экран
│   ├── SelectedWork/             # проекты
│   ├── About/, Technology/       # обо мне и технологии
│   ├── Experience/               # опыт работы
│   └── Contact/, Footer/         # контакты и подвал
├── entities/                     # данные и реэкспорты сущностей
│   ├── experience/               # данные опыта
│   └── project/                  # каталог и загрузка проектов
├── shared/
│   ├── lib/                      # анимации, хуки и вспомогательные функции
│   ├── providers/                # styled-components, приложение
│   └── ui/                       # общие компоненты, включая new-design/
├── theme/                        # tokens, breakpoints, media, global-styles
└── types/                        # theme.ts, entities.ts, styled.d.ts
```

Корень репозитория: `vite.config.ts`, `package.json`, `eslint.config.js`, `tsconfig.json`.

## Стек

| Направление       | Что используется                                                                                                     |
| ----------------- | -------------------------------------------------------------------------------------------------------------------- |
| Проект            | React 19, TypeScript, Vite, Yarn 4                                                                                   |
| Стили             | **styled-components** (`styled.ts` рядом с компонентами), **styled-media-query**                                     |
| Тема, брейкпоинты | Светлая и тёмная темы в [`src/theme/new-design.ts`](src/theme/new-design.ts), брейкпоинты в [`src/theme`](src/theme) |
| Типы сущностей    | [`src/types/entities.ts`](src/types/entities.ts)                                                                     |
| Анимации          | **Framer Motion** — `whileInView`, variants в [`src/shared/lib/animations.ts`](src/shared/lib/animations.ts)         |
| Цветовые акценты  | CSS-переменные темы, включая `--accent`                                                                              |
| Иконки            | **Fantasticon** и **Font Awesome** (React)                                                                           |

**Font Awesome**

- `config.autoAddCss = false` → [`src/shared/lib/fontawesome.ts`](src/shared/lib/fontawesome.ts) (реэкспорт иконок из [`fontawesome-icons.ts`](src/shared/lib/fontawesome-icons.ts))
- Обёртка: [`FaIcon`](src/shared/ui/fa-icon/index.tsx) — проп `size` как в FA (`"sm"`, `"lg"`, `"1x"` …), опционально `pixels` (px)

**Fantasticon**

- Исходники SVG лежат в [`fantasticon/icons`](fantasticon/icons). Команда `yarn icofont` обновляет шрифты и JSON, затем форматирует JSON через Prettier.

Проекты задаются в [`src/entities/project/data.ts`](src/entities/project/data.ts). Записи с `title` выводятся из каталога, для остальных загружается `<id>.json` из ветки `master` репозитория проекта. Локальные превью лежат в [`public/img`](public/img).


## Запуск dev-сервера

```bash
yarn
yarn dev
```

Откройте [http://localhost:5173/portfolio-ed/](http://localhost:5173/portfolio-ed/).

## Сборка

```bash
yarn build # Сборка проекта в папку dist
yarn start # Запуск локального сервера сборки из папки dist
```

## Деплой на GitHub Pages

```bash
yarn deploy # Важно! Перед этим необходимо собрать проект через yarn build
```

## Качество кода

```bash
yarn lint
yarn format
```

`format` — Prettier для `src/**` и (`*.ts`, `*.tsx`).
