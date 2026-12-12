// Общие функции клиентской части админки.

export type Lang = 'ru' | 'en';

export interface CaseText {
  title: string;
  summary: string;
  client: string;
  role: string;
  duration: string;
  tags: string[];
  coverAlt: string;
  galleryAlts: string[];
  body: string;
}

export interface CaseData {
  slug: string;
  missing?: Lang[];
  shared: {
    year: number | string; // 2025 или '2020–2026'
    order: number;
    accent: string;
    figma: string; // ссылка на макеты в Figma, пусто — не показывать
    result: string; // ссылка на готовый результат, пусто — не показывать
    featured: boolean;
    draft: boolean;
    cover: string;
    gallery: string[];
  };
  ru: CaseText;
  en: CaseText;
}

export interface CaseListItem {
  slug: string;
  title: Record<Lang, string>;
  year: number | string;
  order: number;
  featured: boolean;
  draft: boolean;
  cover: string;
  galleryCount: number;
  missing: Lang[];
}

const API = '/__admin/api/';

export class ApiError extends Error {
  constructor(public errors: string[]) {
    super(errors.join('\n'));
  }
}

export async function api<T>(route: string, init?: { method?: string; body?: unknown }): Promise<T> {
  const res = await fetch(API + route, {
    method: init?.method ?? 'GET',
    headers: init?.body ? { 'Content-Type': 'application/json' } : undefined,
    body: init?.body ? JSON.stringify(init.body) : undefined,
  });
  const data = await res.json().catch(() => ({ errors: [`Ошибка ${res.status}`] }));
  if (!res.ok || data?.ok === false) throw new ApiError(data?.errors ?? [`Ошибка ${res.status}`]);
  return data as T;
}

/** Адрес картинки для превью в админке. */
export const fileUrl = (ref: string) => `${API}file?ref=${encodeURIComponent(ref)}`;

/** Загружает файл картинки в папку работы, возвращает путь для frontmatter. */
export async function uploadImage(slug: string, file: File): Promise<string> {
  const data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1] ?? '');
    reader.onerror = () => reject(new ApiError([`Не удалось прочитать файл ${file.name}`]));
    reader.readAsDataURL(file);
  });
  const res = await api<{ ref: string; before: number; after: number }>('upload', { method: 'POST', body: { slug, name: file.name, data } });
  if (res.after < res.before * 0.9) {
    const mb = (n: number) => (n / 1024 / 1024).toLocaleString('ru-RU', { maximumFractionDigits: 1 });
    toast(`«${file.name}» уменьшен: ${mb(res.before)} → ${mb(res.after)} МБ`);
  }
  return res.ref;
}

let toastTimer: number | undefined;
export function toast(message: string, isError = false) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.classList.toggle('is-error', isError);
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => (el.hidden = true), isError ? 6000 : 3000);
}

// После записи файлов Vite перезагружает страницу — сообщение переживает перезагрузку через sessionStorage.
const FLASH_KEY = 'admin-flash';
export function flash(message: string, isError = false) {
  toast(message, isError);
  try {
    sessionStorage.setItem(FLASH_KEY, JSON.stringify({ message, isError, at: Date.now() }));
  } catch {}
}
export function showFlash() {
  try {
    const raw = sessionStorage.getItem(FLASH_KEY);
    sessionStorage.removeItem(FLASH_KEY);
    const f = raw ? JSON.parse(raw) : null;
    if (f && Date.now() - f.at < 15000) toast(f.message, f.isError);
  } catch {}
}

export const errorText =(e: unknown) => (e instanceof ApiError ? e.errors.join('\n') : e instanceof Error ? e.message : String(e));

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, ...children: (Node | string | null | false)[]) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') node.className = String(v);
    else if (k === 'dataset') Object.assign(node.dataset, v);
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v as EventListener);
    else if (k in node && typeof v !== 'string') (node as unknown as Record<string, unknown>)[k] = v;
    else node.setAttribute(k, v === true ? '' : String(v));
  }
  for (const c of children) if (c !== null && c !== false) node.append(c);
  return node;
}
