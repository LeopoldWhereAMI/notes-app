import { config } from 'dotenv';
import { defineConfig } from 'prisma/config';

const result = config({
  path: '.env.test',
  override: true,
});

const databaseUrl = result.parsed?.DATABASE_URL;

if (result.error || !databaseUrl) {
  throw new Error('Не удалось загрузить DATABASE_URL из .env.test');
}

const url = new URL(databaseUrl);

if (
  !['postgresql:', 'postgres:'].includes(url.protocol) ||
  !['localhost', '127.0.0.1'].includes(url.hostname) ||
  url.port !== '5432' ||
  url.pathname !== '/notes_test'
) {
  throw new Error('Разрешено подключение только к локальной notes_test');
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: databaseUrl,
  },
});
