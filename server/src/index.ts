import { app } from './app.js';
import { prisma } from './lib/prisma.js';

const port = Number(process.env.PORT) || 3000;

const server = app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

let isShuttingDown = false;

function shutdown(signal: 'SIGINT' | 'SIGTERM') {
  if (isShuttingDown) return;

  isShuttingDown = true;

  console.log(`${signal} signal received: closing HTTP server`);

  const timerId = setTimeout(() => {
    console.error('Graceful shutdown timed out');
    process.exit(1);
  }, 10_000);

  server.close(async () => {
    try {
      await prisma.$disconnect();
      console.log('Prisma disconnected');
      clearTimeout(timerId);
      console.log('HTTP server closed');
      process.exit(0);
    } catch (error) {
      console.error(error);
      process.exit(1);
    }
  });
}

process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));
