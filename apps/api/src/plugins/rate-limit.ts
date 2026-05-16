import type { FastifyInstance } from 'fastify';
import rateLimit from '@fastify/rate-limit';

export const registerRateLimit = async (app: FastifyInstance): Promise<void> => {
  await app.register(rateLimit, {
    max: 300,
    timeWindow: '1 minute',
  });
};
