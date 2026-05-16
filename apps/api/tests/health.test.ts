import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import request from 'supertest';
import type { FastifyInstance } from 'fastify';

import { HealthResponseSchema } from '../src/schemas/health.js';
import { buildTestApp } from './helpers.js';

describe('GET /api/v1/health', () => {
  let app: FastifyInstance | undefined;
  let baseUrl: string;

  beforeAll(async () => {
    app = await buildTestApp();
    const address = await app.listen({ host: '127.0.0.1', port: 0 });
    baseUrl = address;
  });

  afterAll(async () => {
    if (app) await app.close();
  });

  it('returns 200 with a schema-valid HealthResponse', async () => {
    const res = await request(baseUrl).get('/api/v1/health');

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/application\/json/);

    const parsed = HealthResponseSchema.safeParse(res.body);
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.status).toBe('ok');
      expect(parsed.data.version).toMatch(/^\d+\.\d+\.\d+/);
      expect(parsed.data.uptime).toBeGreaterThanOrEqual(0);
    }
  });
});
