// Все личные данные сайта — в одном месте. Замените заглушки на свои.
export const site = {
  name: 'Имя Фамилия',
  role: 'UI/UX дизайнер',
  city: 'Москва',
  description:
    'UI/UX дизайнер: интерфейсы веб-сервисов и мобильных приложений, дизайн-системы. Портфолио и контакты.',
  available: true, // показывает плашку «Открыт к проектам»
  email: 'hello@example.ru',
  contacts: [
    { label: 'Telegram', value: '@username', href: 'https://t.me/username' },
    { label: 'Email', value: 'hello@example.ru', href: 'mailto:hello@example.ru' },
    { label: 'Behance', value: 'behance.net/username', href: 'https://www.behance.net/username' },
    { label: 'Dribbble', value: 'dribbble.com/username', href: 'https://dribbble.com/username' },
  ],
  // Положите файл в public/cv.pdf
  cv: '/cv.pdf',
};

export const nav = [
  { label: 'Работы', href: '/work/' },
  { label: 'Обо мне', href: '/about/' },
  { label: 'Контакты', href: '/contacts/' },
];
