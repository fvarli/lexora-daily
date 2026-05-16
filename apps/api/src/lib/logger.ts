import type { LoggerOptions } from 'pino';

export const buildLoggerOptions = (env: {
  NODE_ENV: 'development' | 'test' | 'production';
  LOG_LEVEL: string;
}): LoggerOptions => {
  const isDev = env.NODE_ENV === 'development';
  return {
    level: env.LOG_LEVEL,
    base: { service: 'lexora-api' },
    redact: {
      paths: ['req.headers.authorization', 'req.headers.cookie'],
      remove: true,
    },
    ...(isDev
      ? {
          transport: {
            target: 'pino-pretty',
            options: { colorize: true, translateTime: 'HH:MM:ss.l' },
          },
        }
      : {}),
  };
};
