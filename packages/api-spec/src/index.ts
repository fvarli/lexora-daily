import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));

export const openapiPath: string = resolve(here, '..', 'openapi', 'openapi.yaml');
