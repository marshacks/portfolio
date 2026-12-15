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
      available: 'Открыт к предложениям о работе',
      heroStart: 'Проектирую интерфейсы',
      heroAccent: 'и довожу их',
      heroEnd: 'до продакшена',
      lead: '{name} — {role}, {city}. 6 лет в продуктовой команде GameSport, где платформа выросла до 30 млн пользователей. Проектирую UI и дизайн-системы и сам реализую интерфейс во фронтенде с AI-агентами — через код-ревью и релизы команды.',
      viewWork: 'Смотреть работы',
      contact: 'Связаться',
      featured: 'Избранные работы',
      allCases: 'Все кейсы →',
      servicesTitle: 'Что я делаю',
      ctaTitle: 'Ищете дизайнера, который доводит интерфейс до прода?',
      ctaText: 'Открыт к полной занятости: желательно удалённо, но рассмотрю предложения.',
      ctaButton: 'Написать в',
      ctaCv: 'Резюме (PDF)',
    },

    work: {
      title: 'Работы',
      description: 'Кейсы: интерфейсы веб-сервисов, мобильных приложений и дизайн-системы.',
      eyebrow: 'Портфолио',
      lead: 'Отобранные проекты: задача, процесс, решение и результат. Подробнее о каждом — на портфолио-ревью.',
      noticeTitle: 'Внутренние системы — только на портфолио-ревью',
      noticeText: 'Кейсы по CRM, партнёрским кабинетам, админ-панелям и другим системам управления не публикуются на сайте — их показываю только на портфолио-ревью.',
    },

    case: {
      back: '← Все работы',
      client: 'Клиент',
      role: 'Роль',
      year: 'Год',
      duration: 'Срок',
      next: 'Следующий кейс',
      nextAria: 'Следующий кейс',
      figma: 'Смотреть макеты в Figma',
      figmaAria: 'Смотреть макеты в Figma (откроется в новой вкладке)',
      result: 'Посмотреть результат',
      resultAria: 'Посмотреть результат (откроется в новой вкладке)',
      gallery: 'Галерея',
      photo: 'Фото {n}',
      open: 'Открыть фото {n} на весь экран',
      viewer: 'Просмотр фото',
      close: 'Закрыть',
      prev: 'Предыдущее фото',
      nextPhoto: 'Следующее фото',
      zoomIn: 'Увеличить',
      zoomOut: 'Уменьшить',
      zoomReset: 'Исходный размер',
      counter: '{n} из {total}',
      hint: 'Ctrl + колесо или двойной клик — масштаб',
      panHint: 'Фото больше экрана — перетащите или прокрутите',
    },

    about: {
      title: 'Обо мне',
      description: '{name} — {role}. Опыт, навыки, формат работы и резюме.',
      eyebrow: 'Обо мне',
      hello: 'Привет! Я',
      paragraphs: [
        'UI/WEB дизайнер B2B- и B2C-интерфейсов: CRM-системы, партнёрские программы, рекламные платформы, киберспортивные сервисы и аналитика. В дизайне больше 20 лет — от веб-дизайна и арт-дирекшна до продуктовой команды.',
        'Последние 6 лет работал в GameSport: команда из 40 человек, платформа выросла с нескольких сотен тысяч до 30 млн пользователей. Сам проектирую UI и дизайн-системы и довожу интерфейс до рабочего фронтенда через AI-агентов — с код-ревью и релизным процессом команды в GitLab.',
        'UX-анализ и проверку гипотез провожу с помощью LLM, но решения в интерфейсе принимаю сам. Люблю сложные многоуровневые продукты: интерфейсы для меня понятие широкое — даже у чайника есть интерфейс. Вне работы — робототехника, фото и видео, резьба по дереву, походы и рыбалка.',
      ],
      cv: 'Скачать резюме (PDF)',
      contacts: 'Контакты',
      experience: 'Опыт',
      experienceTotal: '22 года в дизайне',
      workFormat: 'Формат работы',
      education: 'Образование и языки',
      skills: 'Навыки и инструменты',
    },

    contacts: {
      title: 'Контакты',
      description: 'Связаться с {name}: Telegram и email.',
      eyebrow: 'Контакты',
      headingLine1: 'Давайте',
      headingLine2: 'поработаем вместе',
      lead: 'Открыт к предложениям о полной занятости — желательно удалённо, но рассмотрю и другие варианты, живу в Санкт-Петербурге. Быстрее всего отвечаю в Telegram: расскажите о команде, продукте и задачах — отвечу в течение дня.',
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
      available: 'Open to job offers',
      heroStart: 'I design interfaces',
      heroAccent: 'and ship them',
      heroEnd: 'to production',
      lead: '{name} — {role}, {city}. 6 years in the GameSport product team, where the platform grew to 30 million users. I design UI and design systems and build the interface in the frontend myself with AI agents — through code review and the team’s releases.',
      viewWork: 'View work',
      contact: 'Get in touch',
      featured: 'Selected work',
      allCases: 'All case studies →',
      servicesTitle: 'What I do',
      ctaTitle: 'Looking for a designer who ships interfaces to production?',
      ctaText: 'Open to full-time roles: remote preferred, but open to other options.',
      ctaButton: 'Message me on',
      ctaCv: 'CV (PDF)',
    },

    work: {
      title: 'Work',
      description: 'Case studies: interfaces for web services, mobile apps and design systems.',
      eyebrow: 'Portfolio',
      lead: 'Selected projects: problem, process, solution and outcome. More detail on each in a portfolio review.',
      noticeTitle: 'Internal tools are shown in a portfolio review only',
      noticeText: "Work on CRMs, partner portals, admin panels and other management systems isn't published on this site. I walk through it in a portfolio review.",
    },

    case: {
      back: '← All work',
      client: 'Client',
      role: 'Role',
      year: 'Year',
      duration: 'Duration',
      next: 'Next case study',
      nextAria: 'Next case study',
      figma: 'View designs in Figma',
      figmaAria: 'View designs in Figma (opens in a new tab)',
      result: 'See the live result',
      resultAria: 'See the live result (opens in a new tab)',
      gallery: 'Gallery',
      photo: 'Photo {n}',
      open: 'Open photo {n} full screen',
      viewer: 'Photo viewer',
      close: 'Close',
      prev: 'Previous photo',
      nextPhoto: 'Next photo',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      zoomReset: 'Reset zoom',
      counter: '{n} of {total}',
      hint: 'Ctrl + scroll or double-click to zoom',
      panHint: 'Larger than the screen — drag or scroll',
    },

    about: {
      title: 'About',
      description: '{name} — {role}. Experience, skills, work preferences and CV.',
      eyebrow: 'About',
      hello: 'Hi! I’m',
      paragraphs: [
        'A UI/Web designer for B2B and B2C interfaces: CRM systems, affiliate programs, ad platforms, esports services and analytics. Over 20 years in design — from web design and art direction to a product team.',
        'For the last 6 years I worked at GameSport: a 40-person team where the platform grew from a few hundred thousand to 30 million users. I design UI and design systems myself and take the interface all the way to a working frontend with AI agents — through code review and the team’s release process in GitLab.',
        'I use LLMs for UX analysis and hypothesis testing, but the interface decisions are mine. I love complex, multi-layered products: to me “interface” is a broad idea — even a kettle has one. Outside work: robotics, photo and video, woodcarving, hiking and fishing.',
      ],
      cv: 'Download CV (PDF)',
      contacts: 'Contact',
      experience: 'Experience',
      experienceTotal: '22 years in design',
      workFormat: 'Work preferences',
      education: 'Education & languages',
      skills: 'Skills & tools',
    },

    contacts: {
      title: 'Contact',
      description: 'Get in touch with {name}: Telegram and email.',
      eyebrow: 'Contact',
      headingLine1: 'Let’s',
      headingLine2: 'work together',
      lead: 'Open to full-time roles — remote preferred, but open to other options; based in Saint Petersburg. Telegram is the fastest way to reach me: tell me about the team, the product and the role — I’ll reply within a day.',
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
