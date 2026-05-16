import { buildApp } from './app.js';
import { loadEnv } from './config/index.js';

const SHUTDOWN_TIMEOUT_MS = 10_000;

const main = async (): Promise<void> => {
  const env = loadEnv();
  const app = await buildApp();

  await app.listen({ host: env.HOST, port: env.PORT });

  const shutdown = (signal: NodeJS.Signals): void => {
    app.log.info({ signal }, 'shutdown initiated');

    const timer = setTimeout(() => {
      app.log.error('shutdown drain timed out — forcing exit');
      process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS).unref();

    app
      .close()
      .then(() => {
        clearTimeout(timer);
        app.log.info('shutdown complete');
        process.exit(0);
      })
      .catch((err: unknown) => {
        clearTimeout(timer);
        app.log.error({ err }, 'shutdown failed');
        process.exit(1);
      });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
};

main().catch((err: unknown) => {
  console.error('failed to start server:', err);
  process.exit(1);
});
