# Notes App

Учебное приложение для заметок на React, Express, Prisma и PostgreSQL.

## Локальный запуск

Нужны Node.js, npm и Docker Compose.

1. Скопируйте `.env.example` в `.env` и `server/.env.example` в `server/.env`. Укажите одинаковый пароль PostgreSQL в обоих файлах.
2. Выполните `npm install` и `docker compose up -d` из корня проекта.
3. В папке `server` выполните `npx prisma generate` и `npx prisma migrate deploy`.
4. Из корня запустите `npm run dev -w server` и `npm run dev -w client` в отдельных терминалах.

Документация API доступна по адресу `http://localhost:3000/api-docs`.

Для интеграционных тестов создайте отдельную базу `notes_test` и файл `server/.env.test` с её `DATABASE_URL`. Примените миграции из `server` командой `npx prisma migrate deploy --config prisma.test.config.ts`. Запустите тесты из корня через `npm test -w server`.

Перед коммитом рекомендую запускать `npm run lint `и `npm run format:check`.
