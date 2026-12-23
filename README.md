# Добро

Сайт сборов Дома милосердия кузнеца Лобова на Next.js 16 и React 19. Публичный адрес — [dobro.domlobova.ru](https://dobro.domlobova.ru/).

## Локальный просмотр

В общей папке проектов запустите `restore.cmd`. Добро доступно на [порту 3002](http://127.0.0.1:3002/), Strapi — на [1446](http://127.0.0.1:1446/admin). Сайты в контейнерах получают копии исходников при старте.

Для разработки из этого репозитория запустите локальный Strapi, установите Node.js 22 с npm и выполните в PowerShell

```powershell
if (!(Test-Path .env.development)) {
    Copy-Item .env.example .env.development
}
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3102
```

Проверьте, что `NEXT_PUBLIC_LOCAL_PREVIEW=true`, а `NEXT_PUBLIC_API_URL=http://127.0.0.1:1446/api`. Откройте [страницу на 3102](http://127.0.0.1:3102/). В предпросмотре форма не отправляет платёж, скрипты CloudPayments и Метрики не загружаются.

## Имена и данные

- `dobro` — папка фронтенда, пакет npm и сервис Docker.
- `NEXT_PUBLIC_SITE_SLUG=domlobova` — код сайта для контента, фильтра пожертвований и метаданных CloudPayments. Изменение кода затронет назначения платежей.
- Git remote, серверный путь и процесс PM2 пока используют имя `domlobova`. Пуш в master запускает [деплой](.github/workflows/deploy.yml).
- Токен Strapi `REST_API_KEY` доступен только на сервере. Рабочие ключи в Git не добавляйте. Для локального снимка оставьте ключи пустыми.

## Навигация по коду

| Раздел | Файлы |
|---|---|
| Главная и фотографии | [page.tsx](app/page.tsx), [hero-transition](app/components/hero-transition/) |
| Список и страницы сборов | [campaigns](app/campaigns/) |
| Контент и лента пожертвований | [services](app/services/) |
| Общая форма, оферта и согласие | [form-donation](app/components/form-donation/), [legal](app/components/legal/) |
| Адрес сайта, canonical, карта и индексация | [site.ts](app/site.ts), [sitemap.ts](app/sitemap.ts), [robots.ts](app/robots.ts) |

## Проверки

В отдельном окне PowerShell из каталога проекта выполните

```powershell
npm run typecheck
npm run lint
node --env-file=.env.development node_modules/next/dist/bin/next build
```

Обычный `npm run build` использует `.env.production` с адресом рабочего API. Для локальной проверки используйте команду выше в чистом окне терминала. На сервере задайте `REST_API_KEY` и `NEXT_PUBLIC_CLOUDPAYMENTS_PUBLIC_ID` до сборки. Для шрифтов next/font/google может требоваться интернет. Проверьте главную, /campaigns и отдельный сбор, открытие и закрытие оферты, согласия и формы. В локальном режиме кнопка оплаты должна быть отключена.
