import { z } from 'zod';

export const ErrorResponseSchema = z
  .object({
    code: z.string().min(1),
    message: z.string().min(1),
    requestId: z.string().optional(),
    details: z.record(z.unknown()).optional(),
  })
  .strict();

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;
