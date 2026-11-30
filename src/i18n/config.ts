// Языки сайта. Русский — основной (без префикса в адресе), английский — /en/.
export const languages = {
  ru: { label: 'RU', name: 'Русский', locale: 'ru_RU', htmlLang: 'ru' },
  en: { label: 'EN', name: 'English', locale: 'en_US', htmlLang: 'en' },
} as const;

export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];
export const defaultLang: Lang = 'ru';

/** Язык текущей страницы по адресу. */
export function getLang(url: URL): Lang {
  return /^\/en(\/|$)/.test(url.pathname) ? 'en' : 'ru';
}

/** Адрес без языкового префикса: /en/work/ → /work/ */
export function stripLang(pathname: string): string {
  return pathname.replace(/^\/en(?=\/|$)/, '') || '/';
}

/** Добавляет языковой префикс: ('/work/', 'en') → /en/work/ */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean}`;
}

/** Та же страница на другом языке. */
export function switchLangPath(url: URL, to: Lang): string {
  return localizePath(stripLang(url.pathname), to);
}
