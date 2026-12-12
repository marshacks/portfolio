// Работа с файлами кейсов для локальной админки.
// Кейс = две версии: src/content/cases/ru/<slug>.md(x) и src/content/cases/en/<slug>.md(x).
// Картинки, загруженные через админку, лежат в src/assets/cases/<slug>/.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import path from 'node:path';
import sharp from 'sharp';
import YAML from 'yaml';

export const LANGS = ['ru', 'en'];
const CYRILLIC = /[А-Яа-яЁё]/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const IMAGE_EXT = ['jpg', 'jpeg', 'png', 'webp', 'avif', 'gif'];
const MIME = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', avif: 'image/avif', gif: 'image/gif' };

// Сайт показывает картинки не шире 2400 px, поэтому исходники больше 3000 px по длинной стороне
// уменьшаются при загрузке. Формат сохраняется, качество высокое; метаданные (EXIF, в т. ч. GPS) удаляются.
const MAX_SIDE = 3000;
const ENCODE = {
  jpg: (img) => img.jpeg({ quality: 88, mozjpeg: true }),
  jpeg: (img) => img.jpeg({ quality: 88, mozjpeg: true }),
  png: (img) => img.png({ compressionLevel: 9, effort: 10 }),
  webp: (img) => img.webp({ quality: 90, effort: 6 }),
  avif: (img) => img.avif({ quality: 70, effort: 6 }),
};

/** Уменьшает картинку до MAX_SIDE и пережимает. GIF (может быть анимацией) не трогаем. */
async function shrinkImage(buffer, ext) {
  const before = buffer.length;
  if (!ENCODE[ext]) return { data: buffer, info: { before, after: before } };
  const img = sharp(buffer, { failOn: 'error' });
  const meta = await img.metadata();
  const pipeline = img.rotate().resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true });
  const data = await ENCODE[ext](pipeline).toBuffer();
  const resized = Math.max(meta.width ?? 0, meta.height ?? 0) > MAX_SIDE;
  // если картинку не уменьшали и пережатая вышла не легче — оставляем оригинал
  const out = !resized && data.length >= before ? buffer : data;
  return { data: out, info: { before, after: out.length } };
}

/** Последний год: 2025 → 2025, '2020–2026' → 2026. */
const yearEnd = (y) => Number(String(y).match(/\d{4}/g)?.pop() ?? 0);

/**
 * Диапазон лет пишется с длинным тире и пробелами: '2019 — 2026'.
 * Дефис «-» или «..» (тире на клавиатуре нет) заменяются на длинное тире.
 * Короткое тире «–», если его поставили явно, сохраняется: '2019–2026'. Один год → число 2025.
 */
function normalizeYear(value) {
  const s = String(value ?? '').trim();
  const m = s.match(/^(\d{4})\s*([-–—]|\.\.)\s*(\d{4})$/);
  if (m) {
    if (m[1] === m[3]) return Number(m[1]);
    return m[2] === '–' ? `${m[1]}–${m[3]}` : `${m[1]} — ${m[3]}`;
  }
  return /^\d{4}$/.test(s) ? Number(s) : s;
}

export function createStore(root) {
  const casesDir = path.join(root, 'src/content/cases');
  const assetsDir = path.join(root, 'src/assets');
  const caseAssetsDir = path.join(assetsDir, 'cases');
  // Пути к картинкам в frontmatter считаются от папки языка (ru/ и en/ на одном уровне)
  const refBase = path.join(casesDir, 'ru');

  const toAbs = (ref) => path.resolve(refBase, ref);
  const toRef = (abs) => path.relative(refBase, abs).split(path.sep).join('/');
  const insideAssets = (abs) => abs.startsWith(assetsDir + path.sep);

  function caseFile(lang, slug) {
    for (const ext of ['mdx', 'md']) {
      const f = path.join(casesDir, lang, `${slug}.${ext}`);
      if (existsSync(f)) return f;
    }
    return null;
  }

  function parseFile(file) {
    const text = readFileSync(file, 'utf8').replace(/^﻿/, '');
    const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!m) return { data: {}, body: text };
    return { data: YAML.parse(m[1]) ?? {}, body: m[2].replace(/^\r?\n/, '') };
  }

  function slugs() {
    const dir = path.join(casesDir, 'ru');
    if (!existsSync(dir)) return [];
    return readdirSync(dir)
      .filter((f) => /\.mdx?$/.test(f))
      .map((f) => f.replace(/\.mdx?$/, ''));
  }

  /** Полные данные кейса в формате админки. */
  function read(slug) {
    const files = Object.fromEntries(LANGS.map((l) => [l, caseFile(l, slug)]));
    if (!files.ru && !files.en) return null;
    const parsed = Object.fromEntries(LANGS.map((l) => [l, files[l] ? parseFile(files[l]) : { data: {}, body: '' }]));
    const base = parsed.ru.data.title ? parsed.ru.data : parsed.en.data;
    const gallery = (base.gallery ?? []).map((g) => g.src);
    const text = (l) => {
      const d = parsed[l].data;
      const alts = new Map((d.gallery ?? []).map((g) => [g.src, g.alt ?? '']));
      return {
        title: d.title ?? '',
        summary: d.summary ?? '',
        client: d.client ?? '',
        role: d.role ?? '',
        duration: d.duration ?? '',
        tags: d.tags ?? [],
        coverAlt: d.coverAlt ?? '',
        galleryAlts: gallery.map((src) => alts.get(src) ?? ''),
        body: parsed[l].body,
      };
    };
    return {
      slug,
      missing: LANGS.filter((l) => !files[l]),
      shared: {
        year: base.year ?? new Date().getFullYear(),
        order: base.order ?? 100,
        accent: base.accent ?? '#5b5bf0',
        figma: base.figma ?? '',
        result: base.result ?? '',
        featured: Boolean(base.featured),
        draft: Boolean(base.draft),
        cover: base.cover ?? '',
        gallery,
      },
      ru: text('ru'),
      en: text('en'),
    };
  }

  function list() {
    return slugs()
      .map((slug) => {
        const c = read(slug);
        return {
          slug,
          title: { ru: c.ru.title, en: c.en.title },
          year: c.shared.year,
          order: c.shared.order,
          featured: c.shared.featured,
          draft: c.shared.draft,
          cover: c.shared.cover,
          galleryCount: c.shared.gallery.length,
          missing: c.missing,
        };
      })
      .sort((a, b) => a.order - b.order || yearEnd(b.year) - yearEnd(a.year));
  }

  /** Проверка перед сохранением — те же правила, что у scripts/check-i18n.mjs, плюс обязательные поля. */
  function validate(c, isNew) {
    const errors = [];
    if (!SLUG.test(c.slug ?? '')) errors.push('Адрес (slug): только латиница в нижнем регистре, цифры и дефисы, например «crm-redesign».');
    else if (isNew && (caseFile('ru', c.slug) || caseFile('en', c.slug))) errors.push(`Работа с адресом «${c.slug}» уже есть.`);
    const years = String(c.shared.year).match(/^(\d{4})(?:(?:–| — )(\d{4}))?$/);
    if (!years) errors.push('Год: укажите год (2025) или диапазон (2020–2026).');
    else if (years.slice(1).filter(Boolean).some((y) => +y < 1990 || +y > 2100)) errors.push('Год: допустимы годы с 1990 по 2100.');
    else if (years[2] && +years[2] <= +years[1]) errors.push('Год: в диапазоне второй год должен быть больше первого.');
    if (!Number.isFinite(c.shared.order)) errors.push('Порядок: нужно число.');
    if (!/^#[0-9a-f]{6}$/i.test(c.shared.accent)) errors.push('Акцентный цвет: формат #RRGGBB.');
    if (c.shared.figma) {
      let url = null;
      try {
        url = new URL(c.shared.figma);
      } catch {}
      if (!url || url.protocol !== 'https:') errors.push('Ссылка на Figma: нужна полная ссылка, начинается с https://');
      else if (!/(^|\.)figma\.com$/.test(url.hostname)) errors.push('Ссылка на Figma: адрес должен быть на figma.com (например, https://www.figma.com/design/…).');
    }
    if (c.shared.result) {
      let url = null;
      try {
        url = new URL(c.shared.result);
      } catch {}
      if (!url || !['https:', 'http:'].includes(url.protocol)) errors.push('Ссылка на результат: нужна полная ссылка, начинается с https://');
    }
    if (!c.shared.cover) errors.push('Добавьте обложку.');
    for (const ref of [c.shared.cover, ...c.shared.gallery].filter(Boolean)) {
      const abs = toAbs(ref);
      if (!insideAssets(abs) || !existsSync(abs)) errors.push(`Картинка не найдена: ${ref}`);
    }
    const names = { ru: 'RU', en: 'EN' };
    const required = { title: 'Название', summary: 'Краткое описание', client: 'Клиент', role: 'Роль', coverAlt: 'Описание обложки', body: 'Текст кейса' };
    for (const l of LANGS) {
      for (const [k, label] of Object.entries(required)) if (!String(c[l][k] ?? '').trim()) errors.push(`${names[l]}: заполните поле «${label}».`);
    }
    if (Boolean(c.ru.duration.trim()) !== Boolean(c.en.duration.trim())) errors.push('Срок: заполните в обеих версиях или оставьте пустым в обеих.');
    if (c.ru.tags.length !== c.en.tags.length) errors.push(`Теги: в RU ${c.ru.tags.length}, в EN ${c.en.tags.length} — должно быть одинаково.`);
    c.shared.gallery.forEach((_, i) => {
      if (Boolean(c.ru.galleryAlts[i]?.trim()) !== Boolean(c.en.galleryAlts[i]?.trim()))
        errors.push(`Галерея, фото ${i + 1}: подпись заполнена только на одном языке.`);
    });
    const count = (s, re) => (s.match(re) ?? []).length;
    const h = LANGS.map((l) => count(c[l].body, /^#{2,3} /gm));
    if (h[0] !== h[1]) errors.push(`Текст кейса: заголовков ## / ### в RU ${h[0]}, в EN ${h[1]} — структура должна совпадать.`);
    const im = LANGS.map((l) => count(c[l].body, /!\[/g));
    if (im[0] !== im[1]) errors.push(`Текст кейса: картинок в RU ${im[0]}, в EN ${im[1]}.`);
    const en = c.en;
    const enText = [en.title, en.summary, en.client, en.role, en.duration, en.coverAlt, en.body, ...en.tags, ...en.galleryAlts].join('\n');
    const cyr = enText.split('\n').find((line) => CYRILLIC.test(line));
    if (cyr) errors.push(`EN: в английской версии есть кириллица — «${cyr.trim().slice(0, 80)}».`);
    return errors;
  }

  function normalize(input) {
    const str = (v) => String(v ?? '').trim();
    const tags = (v) => (Array.isArray(v) ? v : String(v ?? '').split(',')).map((t) => String(t).trim()).filter(Boolean);
    const shared = input.shared ?? {};
    const gallery = (shared.gallery ?? []).map(String);
    const text = (t = {}) => ({
      title: str(t.title),
      summary: str(t.summary),
      client: str(t.client),
      role: str(t.role),
      duration: str(t.duration),
      tags: tags(t.tags),
      coverAlt: str(t.coverAlt),
      galleryAlts: gallery.map((_, i) => str(t.galleryAlts?.[i])),
      body: String(t.body ?? '').replace(/\r\n/g, '\n').trim() + '\n',
    });
    return {
      slug: str(input.slug),
      shared: {
        year: normalizeYear(shared.year),
        order: Number(shared.order),
        accent: str(shared.accent),
        figma: str(shared.figma),
        result: /^www\./i.test(str(shared.result)) ? `https://${str(shared.result)}` : str(shared.result),
        featured: Boolean(shared.featured),
        draft: Boolean(shared.draft),
        cover: str(shared.cover),
        gallery,
      },
      ru: text(input.ru),
      en: text(input.en),
    };
  }

  function serialize(c, l) {
    const t = c[l];
    const data = {
      title: t.title,
      summary: t.summary,
      client: t.client,
      role: t.role,
      year: c.shared.year,
      ...(t.duration ? { duration: t.duration } : {}),
      tags: t.tags,
      cover: c.shared.cover,
      coverAlt: t.coverAlt,
      ...(c.shared.gallery.length ? { gallery: c.shared.gallery.map((src, i) => ({ src, alt: t.galleryAlts[i] })) } : {}),
      accent: c.shared.accent,
      ...(c.shared.figma ? { figma: c.shared.figma } : {}),
      ...(c.shared.result ? { result: c.shared.result } : {}),
      order: c.shared.order,
      featured: c.shared.featured,
      draft: c.shared.draft,
    };
    const fm = YAML.stringify(data, { lineWidth: 0 }).replace(/^tags:\n((?:  - .*\n)*)/m, (_, items) => {
      // теги одной строкой — так их удобнее читать в файле
      const list = items.split('\n').filter(Boolean).map((s) => s.replace(/^  - /, ''));
      return `tags: [${list.join(', ')}]\n`;
    });
    return `---\n${fm}---\n\n${t.body}`;
  }

  /** Удаляет файлы из папки кейса, на которые больше не ссылается ни одна версия. */
  function cleanup(slug) {
    const dir = path.join(caseAssetsDir, slug);
    if (!existsSync(dir)) return;
    const c = read(slug);
    const used = new Set(c ? [c.shared.cover, ...c.shared.gallery].map((r) => toAbs(r)) : []);
    for (const f of readdirSync(dir)) {
      const abs = path.join(dir, f);
      if (statSync(abs).isFile() && !used.has(abs)) unlinkSync(abs);
    }
    if (!readdirSync(dir).length) rmSync(dir, { recursive: true });
  }

  /** Проверяет данные; если всё в порядке — возвращает commit(), который запишет файлы. */
  function prepareSave(input, isNew) {
    const c = normalize(input);
    const errors = validate(c, isNew);
    if (errors.length) return { ok: false, errors };
    return { ok: true, slug: c.slug, commit: () => write(c) };
  }

  function write(c) {
    for (const l of LANGS) {
      // Админка пишет обычный Markdown (.md): в .mdx символы { } < > в тексте ломают сборку
      const file = path.join(casesDir, l, `${c.slug}.md`);
      const old = caseFile(l, c.slug);
      mkdirSync(path.dirname(file), { recursive: true });
      writeFileSync(file, serialize(c, l), 'utf8');
      if (old && old !== file) unlinkSync(old);
    }
    cleanup(c.slug);
  }

  function remove(slug) {
    if (!SLUG.test(slug)) return { ok: false, errors: ['Неверный адрес.'] };
    for (const l of LANGS) {
      const f = caseFile(l, slug);
      if (f) unlinkSync(f);
    }
    const dir = path.join(caseAssetsDir, slug);
    if (existsSync(dir)) rmSync(dir, { recursive: true });
    return { ok: true };
  }

  /** Новый порядок: order = позиция в списке (1, 2, 3…) в обеих версиях. */
  function reorder(order) {
    order.forEach((slug, i) => {
      for (const l of LANGS) {
        const f = caseFile(l, slug);
        if (!f) continue;
        const text = readFileSync(f, 'utf8');
        const m = text.match(/^(---\r?\n)([\s\S]*?)(\r?\n---)/);
        if (!m) continue;
        const fm = /^order:.*$/m.test(m[2]) ? m[2].replace(/^order:.*$/m, `order: ${i + 1}`) : `${m[2]}\norder: ${i + 1}`;
        const next = m[1] + fm + m[3] + text.slice(m[0].length);
        if (next !== text) writeFileSync(f, next, 'utf8');
      }
    });
    return { ok: true };
  }

  async function upload(slug, name, base64) {
    if (!SLUG.test(slug ?? '')) return { ok: false, errors: ['Сначала укажите адрес работы (slug) — картинки сохраняются в её папку.'] };
    const ext = String(name).split('.').pop().toLowerCase();
    if (!IMAGE_EXT.includes(ext)) return { ok: false, errors: [`Формат .${ext} не поддерживается. Можно: ${IMAGE_EXT.join(', ')}.`] };
    const stem =
      String(name)
        .replace(/\.[^.]+$/, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 40) || 'image';
    const dir = path.join(caseAssetsDir, slug);
    mkdirSync(dir, { recursive: true });
    const abs = path.join(dir, `${stem}-${randomBytes(3).toString('hex')}.${ext === 'jpeg' ? 'jpg' : ext}`);
    const original = Buffer.from(base64, 'base64');
    let result;
    try {
      result = await shrinkImage(original, ext);
    } catch {
      return { ok: false, errors: [`Не удалось прочитать картинку «${name}» — файл повреждён или это не изображение.`] };
    }
    writeFileSync(abs, result.data);
    return { ok: true, ref: toRef(abs), ...result.info };
  }

  /** Отдаёт картинку по ссылке из frontmatter — только из src/assets. */
  function file(ref) {
    const abs = toAbs(String(ref ?? ''));
    if (!insideAssets(abs) || !existsSync(abs)) return null;
    const ext = abs.split('.').pop().toLowerCase();
    return { data: readFileSync(abs), type: MIME[ext] ?? 'application/octet-stream' };
  }

  return { list, read, prepareSave, remove, reorder, upload, file };
}
