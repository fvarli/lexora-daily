import { z } from 'zod';

export const StatusSchema = z.enum(['ok', 'degraded', 'down']);

export const HealthResponseSchema = z
  .object({
    status: StatusSchema,
    version: z.string(),
    uptime: z.number().nonnegative(),
    timestamp: z.string().datetime({ offset: true }),
  })
  .strict();

export type HealthResponse = z.infer<typeof HealthResponseSchema>;
