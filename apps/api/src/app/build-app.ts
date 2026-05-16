import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import Fastify, { type FastifyInstance } from 'fastify';

import { loadEnv } from '../config/index.js';
import { buildLoggerOptions } from '../lib/logger.js';
import { generateRequestId } from '../lib/request-id.js';
import { registerCookie } from '../plugins/cookie.js';
import { registerCors } from '../plugins/cors.js';
import { registerErrorHandler } from '../plugins/error-handler.js';
import { registerHelmet } from '../plugins/helmet.js';
import { registerJwt } from '../plugins/jwt.js';
import { registerRateLimit } from '../plugins/rate-limit.js';
import { registerSwagger } from '../plugins/swagger.js';
import { registerAdminRoutes } from '../routes/admin/index.js';
import { registerPublicRoutes } from '../routes/public/index.js';

const readPackageVersion = (): string => {
  const here = dirname(fileURLToPath(import.meta.url));
  const pkgPath = resolve(here, '..', '..', 'package.json');
  const raw = readFileSync(pkgPath, 'utf8');
  const pkg = JSON.parse(raw) as { version?: string };
  return pkg.version ?? '0.0.0';
};

export const buildApp = async (): Promise<FastifyInstance> => {
  const env = loadEnv();

  const app = Fastify({
    logger: buildLoggerOptions(env),
    genReqId: () => generateRequestId(),
    disableRequestLogging: false,
    trustProxy: true,
  });

  app.decorate('lexoraVersion', readPackageVersion());

  await registerCookie(app, env.JWT_SECRET);
  await registerJwt(app, env.JWT_SECRET);
  await registerCors(app);
  await registerHelmet(app);
  await registerRateLimit(app);
  await registerSwagger(app);

  registerErrorHandler(app);

  await app.register(
    async (scope) => {
      await scope.register(
        (publicScope, _opts, done) => {
          registerPublicRoutes(publicScope);
          done();
        },
        { prefix: '/' },
      );
      await scope.register(
        (adminScope, _opts, done) => {
          registerAdminRoutes(adminScope);
          done();
        },
        { prefix: '/admin' },
      );
    },
    { prefix: '/api/v1' },
  );

  return app;
};
