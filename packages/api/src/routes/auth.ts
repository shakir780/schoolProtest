import { Hono } from 'hono';
import { auth } from '../auth/config';

const authRoutes = new Hono();

// Auth routes
authRoutes.all('*', async (c) => {
  return auth.handler(c.req.raw);
});

export { authRoutes };
