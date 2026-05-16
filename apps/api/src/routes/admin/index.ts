import type { FastifyInstance } from 'fastify';
import { registerAdminHealthRoute } from './health.js';

export const registerAdminRoutes = (app: FastifyInstance): void => {
  registerAdminHealthRoute(app);
};
