import 'fastify';

declare module 'fastify' {
  interface FastifyInstance {
    lexoraVersion: string;
    // Future decorators (db, redis, queues) declared here.
  }
}
