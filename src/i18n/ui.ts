// Тексты интерфейса на двух языках.
// Структура ru и en должна совпадать — это проверяется при сборке (scripts/check-i18n.mjs).
// Плейсхолдеры {name}, {role}, {city} подставляются автоматически.

export const ui = {
  ru: {
    skipLink: 'К содержимому',
    homeAria: 'На главную',
    navAria: 'Основная навигация',
    themeToggle: 'Переключить тему',
    langSwitch: 'Язык сайта',
    nav: { work: 'Работы', about: 'Обо мне', contacts: 'Контакты' },

    home: {
      available: 'Открыт к новым проектам',
      heroStart: 'Проектирую интерфейсы,',
      heroAccent: 'которыми приятно',
      heroEnd: 'пользоваться',
      lead: '{name} — {role}, {city}. Помогаю продуктам становиться понятнее: от исследования до дизайн-системы и передачи в разработку.',
      viewWork: 'Смотреть работы',
      contact: 'Связаться',
      featured: 'Избранные работы',
      allCases: 'Все кейсы →',
      servicesTitle: 'Чем могу помочь',
      ctaTitle: 'Есть задача? Давайте обсудим',
      ctaButton: 'Написать в',
    },

    work: {
      title: 'Работы',
      description: 'Кейсы: интерфейсы веб-сервисов, мобильных приложений и дизайн-системы.',
      eyebrow: 'Портфолио',
      lead: 'Отобранные проекты с описанием задачи, процесса и результата.',
    },

    case: {
      back: '← Все работы',
      client: 'Клиент',
      role: 'Роль',
      year: 'Год',
      duration: 'Срок',
      next: 'Следующий кейс',
      nextAria: 'Следующий кейс',
    },

    about: {
      title: 'Обо мне',
      description: '{name} — {role}. Опыт, навыки и подход к работе.',
      eyebrow: 'Обо мне',
      hello: 'Привет! Я',
      paragraphs: [
        'Я {role} с опытом больше 6 лет. Работаю с продуктами, где важно разобраться в сложной логике и сделать её простой для пользователя.',
        'Начинаю с вопросов: кто пользователь, какую задачу он решает и где спотыкается. Дальше — сценарии, прототипы, тестирование и только потом визуал. Тесно работаю с разработкой: собираю компоненты так, чтобы их было удобно переносить в код.',
      ],
      cv: 'Скачать резюме (PDF)',
      contacts: 'Контакты',
      experience: 'Опыт',
      skills: 'Навыки и инструменты',
    },

    contacts: {
      title: 'Контакты',
      description: 'Связаться с {name}: Telegram и email.',
      eyebrow: 'Контакты',
      headingLine1: 'Давайте',
      headingLine2: 'поработаем вместе',
      lead: 'Быстрее всего отвечаю в Telegram. Расскажите о задаче, сроках и бюджете — вернусь с ответом в течение дня.',
    },
  },

  en: {
    skipLink: 'Skip to content',
    homeAria: 'Home',
    navAria: 'Main navigation',
    themeToggle: 'Toggle theme',
    langSwitch: 'Site language',
    nav: { work: 'Work', about: 'About', contacts: 'Contact' },

    home: {
      available: 'Available for new projects',
      heroStart: 'I design interfaces',
      heroAccent: 'people enjoy',
      heroEnd: 'using',
      lead: '{name} — {role}, {city}. I help products become clearer: from research to design systems and developer handoff.',
      viewWork: 'View work',
      contact: 'Get in touch',
      featured: 'Selected work',
      allCases: 'All case studies →',
      servicesTitle: 'How I can help',
      ctaTitle: 'Have a project? Let’s talk',
      ctaButton: 'Message me on',
    },

    work: {
      title: 'Work',
      description: 'Case studies: interfaces for web services, mobile apps and design systems.',
      eyebrow: 'Portfolio',
      lead: 'Selected projects with the problem, process and outcome.',
    },

    case: {
      back: '← All work',
      client: 'Client',
      role: 'Role',
      year: 'Year',
      duration: 'Duration',
      next: 'Next case study',
      nextAria: 'Next case study',
    },

    about: {
      title: 'About',
      description: '{name} — {role}. Experience, skills and approach.',
      eyebrow: 'About',
      hello: 'Hi! I’m',
      paragraphs: [
        'I’m a {role} with over 6 years of experience. I work on products where complex logic has to be untangled and made simple for the user.',
        'I start with questions: who the user is, what they are trying to do and where they get stuck. Then come flows, prototypes and testing — and only then visuals. I work closely with developers and build components so they translate easily into code.',
      ],
      cv: 'Download CV (PDF)',
      contacts: 'Contact',
      experience: 'Experience',
      skills: 'Skills & tools',
    },

    contacts: {
      title: 'Contact',
      description: 'Get in touch with {name}: Telegram and email.',
      eyebrow: 'Contact',
      headingLine1: 'Let’s',
      headingLine2: 'work together',
      lead: 'Telegram is the fastest way to reach me. Tell me about the project, timeline and budget — I’ll get back to you within a day.',
    },
  },
};

/** Склонение «кейс» / case по числу. */
export const casesCount = {
  ru: (n: number) => {
    const m10 = n % 10;
    const m100 = n % 100;
    const word =
      m10 === 1 && m100 !== 11 ? 'кейс' : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? 'кейса' : 'кейсов';
    return `${n} ${word}`;
  },
  en: (n: number) => `${n} case ${n === 1 ? 'study' : 'studies'}`,
};

/** Подставляет {name}, {role}, {city} и т.п. */
export function fill(text: string, vars: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (m, key) => vars[key] ?? m);
}
