import type { FastifyInstance } from 'fastify';
import helmet from '@fastify/helmet';

export const registerHelmet = async (app: FastifyInstance): Promise<void> => {
  await app.register(helmet, {
    contentSecurityPolicy: false,
  });
};
