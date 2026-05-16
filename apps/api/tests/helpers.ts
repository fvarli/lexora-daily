import type { FastifyInstance } from 'fastify';

import { buildApp } from '../src/app.js';
import { resetEnvCacheForTests } from '../src/config/index.js';

const TEST_ENV: Record<string, string> = {
  NODE_ENV: 'test',
  HOST: '127.0.0.1',
  PORT: '0',
  LOG_LEVEL: 'silent',
  DATABASE_URL: 'postgres://test:test@localhost:5432/lexora_test',
  REDIS_URL: 'redis://localhost:6379/15',
  JWT_SECRET: 'test-secret-not-for-production-use',
  R2_ACCOUNT_ID: 'test-account',
  R2_ACCESS_KEY_ID: 'test-key',
  R2_SECRET_ACCESS_KEY: 'test-secret',
  R2_BUCKET: 'lexora-test',
  R2_PUBLIC_BASE_URL: 'https://example.test',
};

export const buildTestApp = async (): Promise<FastifyInstance> => {
  resetEnvCacheForTests();
  for (const [key, value] of Object.entries(TEST_ENV)) {
    process.env[key] = value;
  }
  return buildApp();
};
