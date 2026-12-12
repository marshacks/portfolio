// Машинный перевод RU → EN для админки (бесплатный веб-перевод Google, без ключа).
// Один запрос на поле (длинный текст — несколько запросов по абзацам), с паузой между запросами
// и повтором, если сервис просит подождать (429). Разметка Markdown («## », «- », «> », «1. »)
// восстанавливается по русскому оригиналу построчно.

const ENDPOINT = 'https://translate.googleapis.com/translate_a/single';
const CHUNK = 4000; // символов на запрос
const PREFIX = /^(\s*(?:#{1,6}\s+|[-*+]\s+|\d+[.)]\s+|>\s?)*)/;
const CYRILLIC = /[А-Яа-яЁё]/;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let last = 0;
async function request(text) {
  for (let attempt = 0; ; attempt++) {
    const wait = last + 250 - Date.now(); // не чаще 4 запросов в секунду
    if (wait > 0) await sleep(wait);
    last = Date.now();
    const url = new URL(ENDPOINT);
    for (const [k, v] of Object.entries({ client: 'gtx', sl: 'ru', tl: 'en', dt: 't' })) url.searchParams.set(k, v);
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: new URLSearchParams({ q: text }),
      signal: AbortSignal.timeout(20000),
    });
    if (res.ok) {
      const data = await res.json();
      return (data?.[0] ?? []).map((part) => part?.[0] ?? '').join('');
    }
    if ((res.status === 429 || res.status >= 500) && attempt < 3) {
      await sleep(1500 * 2 ** attempt); // 1.5 с, 3 с, 6 с
      continue;
    }
    throw new Error(
      res.status === 429
        ? 'Сервис перевода временно ограничил число запросов. Подождите минуту и сохраните ещё раз.'
        : `Сервис перевода ответил ошибкой ${res.status}. Попробуйте позже.`,
    );
  }
}

/** Делит длинный текст на куски по абзацам. */
function chunks(text) {
  const out = [];
  let cur = '';
  for (const para of text.split(/\n{2,}/)) {
    if (cur && cur.length + para.length + 2 > CHUNK) {
      out.push(cur);
      cur = '';
    }
    cur += (cur ? '\n\n' : '') + para;
  }
  if (cur) out.push(cur);
  return out;
}

/** Возвращает переводу разметку оригинала, если число строк совпало. */
function restoreMarkdown(original, translated) {
  const src = original.split('\n');
  const dst = translated.split('\n');
  if (src.length !== dst.length) return translated;
  return dst
    .map((line, i) => {
      const prefix = src[i].match(PREFIX)[1];
      return prefix + line.replace(PREFIX, '').replace(/\*\* (.+?) \*\*/g, '**$1**').trim();
    })
    .join('\n');
}

// Адреса ссылок [текст](адрес) переводчику не показываем: заменяем меткой (#1), (#2)… и возвращаем после перевода
const MD_LINK = /\[([^\]\n]*)\]\(([^)\s]+)\)/g;

function protectLinks(text) {
  const urls = [];
  const masked = text.replace(MD_LINK, (_, label, url) => `[${label}](#${urls.push(url)})`);
  return { masked, urls };
}

function restoreLinks(text, urls) {
  if (!urls.length) return text;
  return text
    .replace(/\[\s*([^\]\n]*?)\s*\]\s*\(\s*#\s*(\d+)\s*\)/g, (m, label, n) => (urls[n - 1] ? `[${label}](${urls[n - 1]})` : m));
}

async function translateOne(text) {
  const s = String(text ?? '').replace(/\r\n/g, '\n');
  if (!CYRILLIC.test(s)) return s;
  const { masked, urls } = protectLinks(s);
  let result = '';
  for (const part of chunks(masked)) {
    const tr = (await request(part)).replace(/\s+$/, '');
    result += (result ? '\n\n' : '') + tr;
  }
  return restoreLinks(restoreMarkdown(masked, result), urls).trim();
}

/** Переводит список текстов по очереди. */
export async function translateTexts(texts) {
  const out = [];
  for (const t of texts) out.push(await translateOne(t));
  return out;
}
