import { readFileSync } from 'node:fs';

import express from 'express';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import { parse } from 'yaml';

import { errorHandler } from './middleware/errorHandler.js';
import { router } from './routes/notes.route.js';

const openapiFile = readFileSync(new URL('../openapi.yaml', import.meta.url), 'utf-8');

const document = parse(openapiFile);

const app = express();

app.use(morgan('dev'));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(document));

app.use(express.json());

app.get('/api/health', (_, res) => {
  res.send({ status: 'ok' });
});

app.use('/api/notes', router);

app.use(errorHandler);

export { app };
