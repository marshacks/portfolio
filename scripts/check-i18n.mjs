// Проверка, что русская и английская версии сайта синхронны.
// Запускается автоматически перед `npm run build` (и в GitHub Actions) — при ошибке сборка падает.
// Отдельно: `npm run check:i18n`
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import YAML from 'yaml';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = (p) => import(pathToFileURL(path.join(root, p)).href);

const errors = [];
const CYRILLIC = /[А-Яа-яЁё]/;
const placeholders = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');

/** Сравнивает структуру ru и en: те же ключи, длины массивов, типы, плейсхолдеры; в en нет кириллицы. */
function compare(ru, en, where) {
  if (typeof ru !== typeof en || Array.isArray(ru) !== Array.isArray(en)) {
    errors.push(`${where}: разные типы в ru и en`);
    return;
  }
  if (Array.isArray(ru)) {
    if (ru.length !== en.length) errors.push(`${where}: в ru ${ru.length} элементов, в en ${en.length}`);
    ru.forEach((v, i) => i < en.length && compare(v, en[i], `${where}[${i}]`));
    return;
  }
  if (ru && typeof ru === 'object') {
    for (const k of Object.keys(ru)) {
      if (!(k in en)) errors.push(`${where}.${k}: нет перевода на английский`);
      else compare(ru[k], en[k], `${where}.${k}`);
    }
    for (const k of Object.keys(en)) if (!(k in ru)) errors.push(`${where}.${k}: есть в en, но нет в ru`);
    return;
  }
  if (typeof ru === 'string') {
    if (!en.trim()) errors.push(`${where}: пустой перевод`);
    if (CYRILLIC.test(en)) errors.push(`${where}: в английском тексте кириллица — «${en}»`);
    if (placeholders(ru) !== placeholders(en)) errors.push(`${where}: разные плейсхолдеры {…} в ru и en`);
  }
}

// 1. Тексты интерфейса, контент страниц, данные сайта
const { ui } = await load('src/i18n/ui.ts');
const { content } = await load('src/data/content.ts');
const { site } = await load('src/data/site.ts');
compare(ui.ru, ui.en, 'ui');
compare(content.ru, content.en, 'content');
compare(site.i18n.ru, site.i18n.en, 'site.i18n');

// 2. Кейсы: у каждого русского файла есть английский и наоборот
const casesDir = path.join(root, 'src/content/cases');
const list = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const full = path.join(dir, f);
    if (statSync(full).isDirectory()) return list(full).map((x) => `${f}/${x}`);
    return /\.mdx?$/.test(f) ? [f] : [];
  });
const ruFiles = list(path.join(casesDir, 'ru'));
const enFiles = list(path.join(casesDir, 'en'));
for (const f of ruFiles) if (!enFiles.includes(f)) errors.push(`cases: нет английской версии для ru/${f}`);
for (const f of enFiles) if (!ruFiles.includes(f)) errors.push(`cases: нет русской версии для en/${f}`);

// Поля, которые должны совпадать в обеих версиях
const SHARED = ['cover', 'accent', 'figma', 'result', 'order', 'year', 'featured', 'draft'];
const parse = (file) => {
  const text = readFileSync(file, 'utf8');
  const [, fm = '', body = ''] = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/) ?? [];
  const data = YAML.parse(fm) ?? {};
  const field = (k) => JSON.stringify(data[k] ?? null);
  const tags = Array.isArray(data.tags) ? data.tags.length : 0;
  const gallery = JSON.stringify((data.gallery ?? []).map((g) => g.src));
  const headings = (body.match(/^#{2,3} /gm) ?? []).length;
  const images = (body.match(/!\[/g) ?? []).length;
  return { fm, body, field, tags, gallery, headings, images };
};

for (const f of ruFiles.filter((x) => enFiles.includes(x))) {
  const ru = parse(path.join(casesDir, 'ru', f));
  const en = parse(path.join(casesDir, 'en', f));
  for (const k of SHARED) {
    if (ru.field(k) !== en.field(k)) errors.push(`cases/${f}: поле «${k}» отличается (ru: ${ru.field(k)}, en: ${en.field(k)})`);
  }
  if (ru.gallery !== en.gallery) errors.push(`cases/${f}: галерея отличается — в ru и en должны быть одни и те же картинки в том же порядке`);
  if (ru.tags !== en.tags) errors.push(`cases/${f}: разное число тегов (ru: ${ru.tags}, en: ${en.tags})`);
  if (ru.headings !== en.headings) errors.push(`cases/${f}: разное число заголовков (ru: ${ru.headings}, en: ${en.headings}) — текст не синхронизирован`);
  if (ru.images !== en.images) errors.push(`cases/${f}: разное число картинок (ru: ${ru.images}, en: ${en.images})`);
  const cyr = (en.fm + en.body).split('\n').find((line) => CYRILLIC.test(line));
  if (cyr) errors.push(`cases/en/${f}: кириллица в английской версии — «${cyr.trim()}»`);
}

if (errors.length) {
  console.error(`\n✗ Переводы не синхронизированы (${errors.length}):\n  - ${errors.join('\n  - ')}\n`);
  process.exit(1);
}
console.log(`✓ i18n: ru и en синхронизированы (кейсов: ${ruFiles.length}, плюс тексты интерфейса и контент страниц).`);
