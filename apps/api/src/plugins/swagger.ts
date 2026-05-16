import { readFileSync } from 'node:fs';
import type { FastifyInstance } from 'fastify';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import yaml from 'js-yaml';
import { openapiPath } from '@lexora/api-spec';

export const registerSwagger = async (app: FastifyInstance): Promise<void> => {
  const raw = readFileSync(openapiPath, 'utf8');
  const spec = yaml.load(raw) as Record<string, unknown>;

  await app.register(swagger, {
    mode: 'static',
    specification: { document: spec as never },
  });

  await app.register(swaggerUi, {
    routePrefix: '/docs',
    uiConfig: { docExpansion: 'list', deepLinking: true },
  });
};
