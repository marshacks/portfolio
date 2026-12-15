# Публикация на GitHub Pages со своим доменом

## 1. Репозиторий на GitHub

1. Создайте **публичный** репозиторий на github.com (например, `portfolio`). Бесплатные Pages работают только с публичными репозиториями.
2. Отправьте код:

```powershell
git init
git add .
git commit -m "Первая версия портфолио"
git branch -M main
git remote add origin https://github.com/USERNAME/portfolio.git
git push -u origin main
```

## 2. Включить Pages

1. Репозиторий → **Settings → Pages**.
2. В **Build and deployment → Source** выберите **GitHub Actions**.
3. Сборка запустится сама (вкладка **Actions**, workflow `.github/workflows/deploy.yml`). Через 1–2 минуты сайт будет доступен на `https://USERNAME.github.io/portfolio/`.

> Без своего домена сайт живёт в подпапке `/portfolio/`, и ссылки будут ломаться. Поэтому сразу переходите к шагу 3. Временное решение без домена — назвать репозиторий `USERNAME.github.io`.

## 3. Подключить домен

### У регистратора (REG.RU, RU-CENTER и т.п.) — DNS-записи

| Тип   | Имя   | Значение              |
| ----- | ----- | --------------------- |
| A     | @     | 185.199.108.153       |
| A     | @     | 185.199.109.153       |
| A     | @     | 185.199.110.153       |
| A     | @     | 185.199.111.153       |
| CNAME | www   | USERNAME.github.io.   |

По желанию для IPv6 — записи `AAAA` для `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.

### В GitHub

1. **Settings → Pages → Custom domain** — введите `example.ru` → Save.
2. Дождитесь зелёной галочки проверки DNS (от нескольких минут до суток).
3. Включите **Enforce HTTPS**.
4. Рекомендуется: **Settings профиля → Pages → Add a domain** — подтвердить домен TXT-записью, чтобы его никто не смог «занять».

### В проекте

- `astro.config.mjs` → `site: 'https://example.ru'`
- Закоммитьте и запушьте — сайт пересоберётся.

## 4. После запуска

- Сайт закрыт от поисковиков: на всех страницах `<meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex">` (в `src/layouts/Base.astro`), sitemap не создаётся, `cv.pdf` закрыт в `public/robots.txt`. Попасть на сайт можно только по прямой ссылке. Чтобы снова открыть его для поиска — убрать мета-тег и вернуть `@astrojs/sitemap`.
- [Яндекс Метрика](https://metrika.yandex.ru) — вставить код счётчика в `src/layouts/Base.astro` перед `</head>`.

## Обновление сайта

Любой `git push` в ветку `main` автоматически собирает и публикует сайт.

## Если понадобится переехать

Сайт — обычная статика. `npm run build` → содержимое папки `dist/` можно залить в Yandex Cloud Object Storage, на любой хостинг или VPS. Домен останется тем же, поменяются только DNS-записи.
