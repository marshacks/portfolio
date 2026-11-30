// Контент страниц «Главная» и «Обо мне» на двух языках (по резюме).
// Меняете русский — обновите английский: структура проверяется при сборке.

export const content = {
  ru: {
    // Цифры на главной — из резюме
    stats: [
      { value: '30 млн', label: 'пользователей у платформы GameSport' },
      { value: '200+', label: 'экранов выпущено в прод через AI-процесс' },
      { value: '≈3×', label: 'быстрее цикл «идея → интерфейс в проде»' },
      { value: '50+', label: 'критичных UX-проблем найдено до разработки' },
    ],

    services: [
      {
        title: 'Сложные B2B и B2C интерфейсы',
        text: 'CRM, партнёрские программы, рекламные платформы и арбитраж трафика: логика взаимодействия разных ролей, личные кабинеты, дашборды аналитики.',
      },
      {
        title: 'Дизайн-системы',
        text: 'UI-kit на атомарном подходе и дизайн-токены, синхронизированные с кодом, — чтобы дизайн и фронтенд говорили на одном языке.',
      },
      {
        title: 'AI-assisted Design Engineering',
        text: 'Довожу интерфейс до фронтенда на React / Next.js / Tailwind CSS через Claude Code и OpenAI Codex — с merge request, код-ревью и релизами команды в GitLab.',
      },
      {
        title: 'Прототипы и UX-анализ',
        text: 'Функциональные прототипы с рабочей логикой для проверки со стейкхолдерами до старта разработки. Сценарии, edge cases и юзабилити-аудит с помощью LLM.',
      },
    ],

    experience: [
      {
        period: '2020 — 2026',
        company: 'GameSport · WebMasters Russia',
        position: 'UI/UX дизайнер · Design Engineer (AI-assisted)',
        summary:
          'Продуктовая команда из 40 человек: продакт-менеджеры, фронтенд- и бэкенд-разработчики, аналитики. Платформа выросла с нескольких сотен тысяч до 30 млн пользователей; кроме основного продукта — участие в других продуктах компании.',
        highlights: [
          'Проектировал веб и мобильные интерфейсы, CRM, партнёрские программы, рекламные платформы и платформы арбитража трафика с разными ролями пользователей.',
          'Спроектировал и развивал дизайн-систему: UI-kit, атомарный подход, дизайн-токены, синхронизированные с кодом.',
          'Реализовывал интерфейсы сразу во фронтенде (React / Next.js / Tailwind CSS) с AI-агентами — без классической передачи макетов: merge request, код-ревью ведущего разработчика, dev-окружение, тестирование, релиз.',
          'Собирал функциональные прототипы CRM, личных кабинетов и дашбордов и тестировал их со стейкхолдерами до старта разработки.',
          'Результат: цикл «идея → прод» быстрее почти в 3 раза, 200+ экранов и 20+ релизов через AI-процесс, 50+ критичных UX-проблем найдено на этапе прототипов.',
        ],
      },
      {
        period: '2019 — 2020',
        company: 'Reelmotion Games',
        position: 'UI/UX дизайнер',
        summary:
          'Интерфейсы веб-приложений и сервисов, CRM-система, личные кабинеты для разных ролей. Дизайн-система, user flow, прототипы и UI-kit в Figma.',
        highlights: [],
      },
      {
        period: '2013 — 2019',
        company: 'iColor · Top-life · Дивинитас',
        position: 'Веб-дизайнер',
        summary:
          'Сайты и интернет-магазины (в том числе на 4 языках), адаптивный дизайн, проектирование интерфейсов, фирменный стиль, анимация.',
        highlights: [],
      },
      {
        period: '2004 — 2013',
        company: 'Агентство ТЕПЛО · КОПИЦЕНТР · УдГУ и другие',
        position: 'Арт-директор, ведущий дизайнер, преподаватель',
        summary:
          'Руководил штатными дизайнерами, обучал и аттестовывал дизайнеров компании, преподавал компьютерную графику в университете, выступал на международной конференции EVA.',
        highlights: [],
      },
    ],

    workFormat: [
      'Полная занятость',
      'Офис, гибрид или удалённо',
      'Санкт-Петербург, готов к командировкам',
    ],

    education: [
      'Удмуртский государственный университет, Институт искусств и дизайна — компьютерная графика',
      'Русский — родной, английский — B1',
    ],

    skills: [
      {
        group: 'Дизайн',
        items: ['Проектирование интерфейсов', 'Дизайн-системы', 'UI Kit', 'Дизайн-токены', 'Атомарный дизайн', 'User Flow', 'CJM', 'Адаптивный дизайн', 'Мобильные приложения', 'Моушн-дизайн'],
      },
      {
        group: 'AI и разработка',
        items: ['Claude Code', 'OpenAI Codex', 'React / Next.js', 'Tailwind CSS', 'GitLab', 'AI-прототипирование', 'UX-анализ с LLM'],
      },
      {
        group: 'Инструменты',
        items: ['Figma', 'Прототипирование', 'Тестирование прототипов', 'Adobe Photoshop', 'Adobe After Effects'],
      },
    ],
  },

  en: {
    stats: [
      { value: '30M', label: 'users on the GameSport platform' },
      { value: '200+', label: 'screens shipped to production via an AI workflow' },
      { value: '≈3×', label: 'faster from idea to interface in production' },
      { value: '50+', label: 'critical UX issues caught before development' },
    ],

    services: [
      {
        title: 'Complex B2B & B2C interfaces',
        text: 'CRMs, affiliate programs, ad platforms and traffic arbitrage: multi-role interaction logic, user dashboards and analytics.',
      },
      {
        title: 'Design systems',
        text: 'An atomic UI kit and design tokens synced with code, so design and frontend speak the same language.',
      },
      {
        title: 'AI-assisted design engineering',
        text: 'I take interfaces all the way to React / Next.js / Tailwind CSS frontend with Claude Code and OpenAI Codex — through merge requests, code review and the team’s GitLab releases.',
      },
      {
        title: 'Prototypes & UX analysis',
        text: 'Functional prototypes with working logic, validated with stakeholders before development starts. User flows, edge cases and usability audits with the help of LLMs.',
      },
    ],

    experience: [
      {
        period: '2020 — 2026',
        company: 'GameSport · WebMasters Russia',
        position: 'UI/UX Designer · Design Engineer (AI-assisted)',
        summary:
          'A 40-person product team of product managers, frontend and backend developers and analysts. The platform grew from a few hundred thousand to 30 million users; I also contributed to the company’s other products.',
        highlights: [
          'Designed web and mobile interfaces, CRMs, affiliate programs, ad platforms and traffic arbitrage platforms with multiple user roles.',
          'Designed and evolved the design system: atomic UI kit and design tokens synced with code.',
          'Built interfaces directly in the frontend (React / Next.js / Tailwind CSS) with AI agents, skipping the classic design handoff: merge requests, lead developer code review, dev environment, testing, release.',
          'Built functional prototypes of CRMs, user dashboards and analytics and tested them with stakeholders before development.',
          'Outcome: idea-to-production cycle almost 3× faster, 200+ screens and 20+ releases through the AI workflow, 50+ critical UX issues found at the prototype stage.',
        ],
      },
      {
        period: '2019 — 2020',
        company: 'Reelmotion Games',
        position: 'UI/UX Designer',
        summary:
          'Interfaces for web apps and services, a CRM system and dashboards for different user roles. Design system, user flows, prototypes and UI kit in Figma.',
        highlights: [],
      },
      {
        period: '2013 — 2019',
        company: 'iColor · Top-life · Divinitas',
        position: 'Web Designer',
        summary:
          'Websites and online stores (including in 4 languages), responsive design, interface design, brand identity and animation.',
        highlights: [],
      },
      {
        period: '2004 — 2013',
        company: 'TEPLO agency · KOPICENTR · Udmurt State University and others',
        position: 'Art Director, Lead Designer, Lecturer',
        summary:
          'Led in-house designers, trained and assessed the company’s designers, taught computer graphics at a university and spoke at the international EVA conference.',
        highlights: [],
      },
    ],

    workFormat: [
      'Full-time',
      'On-site, hybrid or remote',
      'Saint Petersburg, open to business travel',
    ],

    education: [
      'Udmurt State University, Institute of Arts and Design — Computer Graphics',
      'Russian — native, English — B1',
    ],

    skills: [
      {
        group: 'Design',
        items: ['Interface design', 'Design systems', 'UI kit', 'Design tokens', 'Atomic design', 'User flows', 'CJM', 'Responsive design', 'Mobile apps', 'Motion design'],
      },
      {
        group: 'AI & development',
        items: ['Claude Code', 'OpenAI Codex', 'React / Next.js', 'Tailwind CSS', 'GitLab', 'AI prototyping', 'UX analysis with LLMs'],
      },
      {
        group: 'Tools',
        items: ['Figma', 'Prototyping', 'Prototype testing', 'Adobe Photoshop', 'Adobe After Effects'],
      },
    ],
  },
};
