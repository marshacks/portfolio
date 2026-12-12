// Локальная админка раздела «Работы».
// Подключается ТОЛЬКО в `npm run dev`: при `npm run build` страниц /admin и API нет,
// поэтому на опубликованный сайт (GitHub Pages) админка не попадает.
import { spawnSync } from 'node:child_process';
import { statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const API = '/__admin/api/';

// store.mjs и translate.mjs подгружаются заново, если файл изменился, —
// правки серверной части админки работают без перезапуска npm run dev.
const fresh = new Map();
async function load(name) {
  const url = new URL(`./${name}`, import.meta.url);
  const mtime = statSync(url).mtimeMs;
  const cached = fresh.get(name);
  if (cached?.mtime === mtime) return cached.mod;
  const mod = await import(`${url.href}?v=${mtime}`);
  fresh.set(name, { mtime, mod });
  return mod;
}
const MAX_BODY = 60 * 1024 * 1024; // 60 МБ на запрос (картинка в base64)

function readJson(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) reject(new Error('Файл слишком большой (больше 45 МБ).'));
      else chunks.push(c);
    });
    req.on('end', () => {
      try {
        resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {});
      } catch {
        reject(new Error('Некорректный запрос.'));
      }
    });
    req.on('error', reject);
  });
}

export default function adminIntegration() {
  let root;
  return {
    name: 'portfolio-admin',
    hooks: {
      'astro:config:setup': ({ command, config, injectRoute }) => {
        root = fileURLToPath(config.root);
        if (command !== 'dev') return;
        injectRoute({ pattern: '/admin', entrypoint: fileURLToPath(new URL('./pages/index.astro', import.meta.url)) });
        injectRoute({ pattern: '/admin/edit', entrypoint: fileURLToPath(new URL('./pages/edit.astro', import.meta.url)) });
      },
      'astro:server:setup': ({ server, logger }) => {
        logger.info('Админка работ: http://localhost:4321/admin/ (только локально)');

        server.middlewares.use(async (req, res, next) => {
          const url = new URL(req.url ?? '/', 'http://localhost');
          if (!url.pathname.startsWith(API)) return next();
          const route = url.pathname.slice(API.length).replace(/\/$/, '');
          const send = (status, data) => {
            res.statusCode = status;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.setHeader('Cache-Control', 'no-store');
            res.end(JSON.stringify(data));
          };
          try {
            const store = (await load('store.mjs')).createStore(root);
            const { translateTexts } = await load('translate.mjs');
            if (req.method === 'GET' && route === 'cases') return send(200, store.list());
            if (req.method === 'GET' && route === 'case') {
              const c = store.read(url.searchParams.get('slug') ?? '');
              return c ? send(200, c) : send(404, { errors: ['Работа не найдена.'] });
            }
            if (req.method === 'GET' && route === 'file') {
              const f = store.file(url.searchParams.get('ref'));
              if (!f) return send(404, { errors: ['Файл не найден.'] });
              res.setHeader('Content-Type', f.type);
              res.setHeader('Cache-Control', 'no-store');
              return res.end(f.data);
            }
            // Запись файлов кейсов заставляет dev-сервер перезагрузить открытые страницы.
            // Поэтому сначала отвечаем браузеру, а файлы пишем сразу после ответа.
            const after = (fn) => res.once('finish', () => {
              try {
                fn();
              } catch (e) {
                logger.error(`Не удалось записать изменения: ${e?.stack ?? e}`);
              }
            });
            if (req.method === 'POST' && route === 'case') {
              const body = await readJson(req);
              const result = store.prepareSave(body.case ?? {}, Boolean(body.isNew));
              if (!result.ok) return send(422, result);
              after(() => {
                result.commit();
                // Та же проверка, что и перед сборкой — на случай проблем в других кейсах
                const check = spawnSync(process.execPath, ['scripts/check-i18n.mjs'], { cwd: root, encoding: 'utf8' });
                if (check.status !== 0) logger.warn((check.stdout + check.stderr).trim());
              });
              return send(200, { ok: true, slug: result.slug });
            }
            if (req.method === 'DELETE' && route === 'case') {
              const slug = url.searchParams.get('slug') ?? '';
              if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return send(422, { ok: false, errors: ['Неверный адрес.'] });
              after(() => store.remove(slug));
              return send(200, { ok: true });
            }
            if (req.method === 'POST' && route === 'reorder') {
              const body = await readJson(req);
              const order = Array.isArray(body.order) ? body.order.map(String) : [];
              after(() => store.reorder(order));
              return send(200, { ok: true });
            }
            if (req.method === 'POST' && route === 'translate') {
              const body = await readJson(req);
              const texts = Array.isArray(body.texts) ? body.texts.map(String) : [];
              return send(200, { ok: true, texts: await translateTexts(texts) });
            }
            if (req.method === 'POST' && route === 'upload') {
              const body = await readJson(req);
              const result = await store.upload(body.slug, body.name, body.data);
              return send(result.ok ? 200 : 422, result);
            }
            return send(404, { errors: ['Неизвестный запрос.'] });
          } catch (e) {
            logger.error(String(e?.stack ?? e));
            return send(500, { errors: [e instanceof Error ? e.message : 'Ошибка сервера.'] });
          }
        });
      },
    },
  };
}
