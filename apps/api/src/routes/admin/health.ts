import type { FastifyInstance } from 'fastify';
import { HealthResponseSchema, type HealthResponse } from '../../schemas/health.js';

export const registerAdminHealthRoute = (app: FastifyInstance): void => {
  app.get('/health', (_req, reply) => {
    const body: HealthResponse = {
      status: 'ok',
      version: app.lexoraVersion,
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
    return reply.send(HealthResponseSchema.parse(body));
  });
};
