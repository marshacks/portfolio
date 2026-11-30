// Все личные данные сайта — в одном месте. Замените заглушки на свои.
export const site = {
  name: 'Марат Сейфетдинов',
  role: 'UI/UX дизайнер · Design Engineer (AI-assisted)',
  city: 'Санкт-Петербург',
  description:
    'UI/UX дизайнер · Design Engineer (AI-assisted): интерфейсы веб-сервисов и мобильных приложений, дизайн-системы. Портфолио и контакты.',
  available: true, // показывает плашку «Открыт к проектам»
  email: 'marshacks@gmail.com',
  contacts: [
    { label: 'Telegram', value: '@NidTefes', href: 'https://t.me/NidTefes' },
    { label: 'Email', value: 'marshacks@gmail.com', href: 'mailto:marshacks@gmail.com' },
  ],
  // Положите файл в public/cv.pdf
  cv: '/cv.pdf',
};

export const nav = [
  { label: 'Работы', href: '/work/' },
  { label: 'Обо мне', href: '/about/' },
  { label: 'Контакты', href: '/contacts/' },
];
