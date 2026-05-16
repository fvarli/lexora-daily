import type { FastifyInstance } from 'fastify';
import { registerHealthRoute } from './health.js';

export const registerPublicRoutes = (app: FastifyInstance): void => {
  registerHealthRoute(app);
};
