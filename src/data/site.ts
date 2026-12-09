// Все личные данные сайта — в одном месте.
// ВАЖНО: тексты есть на двух языках. Меняете русский — обновите и английский.
import type { Lang } from '../i18n/config';

export const site = {
  available: true, // показывает плашку «Открыт к предложениям о работе»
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
      role: 'UI/WEB дизайнер · Design Engineer (AI-assisted)',
      city: 'Санкт-Петербург',
      description:
        'UI/WEB дизайнер и Design Engineer (AI-assisted): сложные B2B и B2C интерфейсы, дизайн-системы и фронтенд на React с AI-агентами. Портфолио, опыт и резюме.',
    },
    en: {
      name: 'Marat Seyfetdinov',
      role: 'UI/Web Designer · Design Engineer (AI-assisted)',
      city: 'Saint Petersburg',
      description:
        'UI/Web Designer and Design Engineer (AI-assisted): complex B2B and B2C interfaces, design systems and React frontend built with AI agents. Portfolio, experience and CV.',
    },
  },
};

/** Данные сайта для нужного языка: общие поля + переведённые. */
export function getSite(lang: Lang) {
  const { i18n, ...common } = site;
  return { ...common, ...i18n[lang] };
}
