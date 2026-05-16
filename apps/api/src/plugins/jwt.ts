import type { FastifyInstance } from 'fastify';
import jwt from '@fastify/jwt';

export const registerJwt = async (app: FastifyInstance, secret: string): Promise<void> => {
  await app.register(jwt, {
    secret,
    sign: { expiresIn: '15m' },
  });
};
