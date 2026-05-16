import { logger } from './lib/logger.js';

logger.info('lexora-worker boot — Phase B skeleton; no jobs registered yet.');

const shutdown = (signal: NodeJS.Signals): void => {
  logger.info({ signal }, 'lexora-worker shutting down.');
  process.exit(0);
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

setInterval(() => {
  logger.debug('worker idle heartbeat');
}, 60_000).unref();
