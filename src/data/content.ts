// Контент страниц «Главная» и «Обо мне» на двух языках.
// Меняете русский — обновите английский: структура проверяется при сборке.

export const content = {
  ru: {
    services: [
      { title: 'Продуктовый дизайн', text: 'Исследование, сценарии, прототипы и финальные макеты веб-сервисов и приложений.' },
      { title: 'Дизайн-системы', text: 'Токены, библиотеки компонентов в Figma, документация для разработки.' },
      { title: 'Редизайн', text: 'Аудит интерфейса, поиск проблем в UX, обновление визуального языка продукта.' },
    ],
    // TODO: замените на свой опыт
    experience: [
      { period: '2023 — сейчас', company: 'Компания', position: 'Senior Product Designer' },
      { period: '2020 — 2023', company: 'Студия', position: 'UI/UX дизайнер' },
      { period: '2018 — 2020', company: 'Фриланс', position: 'Веб-дизайнер' },
    ],
    skills: ['Figma', 'Дизайн-системы', 'Прототипирование', 'UX-исследования', 'Юзабилити-тесты', 'Motion', 'Adaptive / Mobile', 'Handoff в разработку'],
  },

  en: {
    services: [
      { title: 'Product design', text: 'Research, user flows, prototypes and final UI for web services and apps.' },
      { title: 'Design systems', text: 'Tokens, Figma component libraries and documentation for developers.' },
      { title: 'Redesign', text: 'UI audits, finding UX issues and refreshing a product’s visual language.' },
    ],
    experience: [
      { period: '2023 — present', company: 'Company', position: 'Senior Product Designer' },
      { period: '2020 — 2023', company: 'Studio', position: 'UI/UX Designer' },
      { period: '2018 — 2020', company: 'Freelance', position: 'Web Designer' },
    ],
    skills: ['Figma', 'Design systems', 'Prototyping', 'UX research', 'Usability testing', 'Motion', 'Adaptive / Mobile', 'Developer handoff'],
  },
};
