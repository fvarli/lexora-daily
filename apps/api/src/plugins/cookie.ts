import type { FastifyInstance } from 'fastify';
import cookie from '@fastify/cookie';

export const registerCookie = async (app: FastifyInstance, secret: string): Promise<void> => {
  await app.register(cookie, {
    secret,
    parseOptions: {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    },
  });
};
