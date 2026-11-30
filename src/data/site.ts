// Все личные данные сайта — в одном месте.
// ВАЖНО: тексты есть на двух языках. Меняете русский — обновите и английский.
import type { Lang } from '../i18n/config';

export const site = {
  available: true, // показывает плашку «Открыт к проектам»
  email: 'marshacks@gmail.com',
  contacts: [
    { label: 'Telegram', value: '@NidTefes', href: 'https://t.me/NidTefes' },
    { label: 'Email', value: 'marshacks@gmail.com', href: 'mailto:marshacks@gmail.com' },
  ],
  // Положите файл в public/cv.pdf
  cv: '/cv.pdf',

  i18n: {
    ru: {
      name: 'Марат Сейфетдинов',
      role: 'UI/UX дизайнер · Design Engineer (AI-assisted)',
      city: 'Санкт-Петербург',
      description:
        'UI/UX дизайнер · Design Engineer (AI-assisted): интерфейсы веб-сервисов и мобильных приложений, дизайн-системы. Портфолио и контакты.',
    },
    en: {
      name: 'Marat Seyfetdinov',
      role: 'UI/UX Designer · Design Engineer (AI-assisted)',
      city: 'Saint Petersburg',
      description:
        'UI/UX Designer · Design Engineer (AI-assisted): interfaces for web services and mobile apps, design systems. Portfolio and contacts.',
    },
  },
};

/** Данные сайта для нужного языка: общие поля + переведённые. */
export function getSite(lang: Lang) {
  const { i18n, ...common } = site;
  return { ...common, ...i18n[lang] };
}
