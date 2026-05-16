import type { FastifyInstance } from 'fastify';
import cors from '@fastify/cors';

export const registerCors = async (app: FastifyInstance): Promise<void> => {
  await app.register(cors, {
    origin: true,
    credentials: true,
  });
};
