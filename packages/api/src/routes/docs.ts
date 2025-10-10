import { Hono } from 'hono';
import { swaggerUI } from '@hono/swagger-ui';
import { openApiSpec } from '../docs/openapi';

const docsRoutes = new Hono();

// OpenAPI JSON endpoint
docsRoutes.get('/openapi.json', (c) => {
  return c.json(openApiSpec);
});

// Swagger UI endpoint
docsRoutes.get(
  '/',
  swaggerUI({
    url: '/api/docs/openapi.json',
  })
);

// Alternative Swagger UI endpoint
docsRoutes.get(
  '/swagger',
  swaggerUI({
    url: '/api/docs/openapi.json',
  })
);

export { docsRoutes };
