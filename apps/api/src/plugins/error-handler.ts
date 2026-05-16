import type { FastifyError, FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import type { ErrorResponse } from '../schemas/error.js';

const isErrorWithStatus = (err: unknown): err is FastifyError => {
  return typeof err === 'object' && err !== null && 'statusCode' in err;
};

export const registerErrorHandler = (app: FastifyInstance): void => {
  app.setErrorHandler((err: FastifyError, req: FastifyRequest, reply: FastifyReply) => {
    const status = isErrorWithStatus(err) && err.statusCode ? err.statusCode : 500;
    const fallbackCode = status >= 500 ? 'INTERNAL_ERROR' : 'REQUEST_FAILED';
    const body: ErrorResponse = {
      code: err.code || fallbackCode,
      message: status >= 500 ? 'Internal server error.' : err.message || 'Request failed.',
      requestId: req.id,
    };

    if (status >= 500) {
      req.log.error({ err }, 'unhandled request error');
    } else {
      req.log.warn({ err, statusCode: status }, 'request error');
    }

    void reply.status(status).send(body);
  });

  app.setNotFoundHandler((req, reply) => {
    const body: ErrorResponse = {
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.url} not found.`,
      requestId: req.id,
    };
    void reply.status(404).send(body);
  });
};
