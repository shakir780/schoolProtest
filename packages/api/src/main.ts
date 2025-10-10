import { Hono } from 'hono';
import { corsMiddleware } from './middleware/cors';
import { authRoutes } from './routes/auth';
import { userRoutes } from './routes/users';
import { healthRoutes } from './routes/health';
import { docsRoutes } from './routes/docs';
import subjectsRouter from './routes/subjects';
import lessonsRouter from './routes/lessons';
import rolesRouter from './routes/roles';
import userRolesRouter from './routes/user-roles';
import { config } from 'dotenv';
import { serve } from '@hono/node-server';

// Load environment variables
config();

const app = new Hono().basePath('/api');

// Middleware
app.use('*', corsMiddleware);

// Routes
app.route('/health', healthRoutes);
app.route('/auth', authRoutes);
app.route('/users', userRoutes);
app.route('/docs', docsRoutes);
app.route('/subjects', subjectsRouter);
app.route('/lessons', lessonsRouter);
app.route('/roles', rolesRouter);
app.route('/user-roles', userRolesRouter);

// Root route
app.get('/', (c) => {
  return c.json({
    message: 'Welcome to the cnx-school-pro API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      auth: '/auth',
      users: '/users',
      docs: '/docs',
      subjects: '/subjects',
      lessons: '/lessons',
      roles: '/roles',
      userRoles: '/user-roles',
    },
  });
});

// 404 handler
app.notFound((c) => {
  return c.json({ error: 'Not Found' }, 404);
});

// Error handler
app.onError((err, c) => {
  console.error('Error:', err);
  return c.json({ error: 'Internal Server Error' }, 500);
});

const port = process.env.PORT || 3003;

console.log(`🚀 Server starting on port ${port}`);

// Start the server
serve({
  fetch: app.fetch,
  port: parseInt(port.toString()),
});

console.log(`✅ Server running on http://localhost:${port}`);

