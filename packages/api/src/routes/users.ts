import { Hono } from 'hono';
import { authMiddleware } from '../middleware/auth';
import { db } from '../db/client';
import { user } from '../db/schema';
import { eq } from 'drizzle-orm';

const userRoutes = new Hono();

// Get current user
userRoutes.get('/me', authMiddleware, async (c) => {
  const user = c.get('user');
  return c.json({ user });
});

// Get user by ID
userRoutes.get('/:id', authMiddleware, async (c) => {
  const id = c.req.param('id');
  
  if (!id) {
    return c.json({ error: 'Invalid user ID' }, 400);
  }

  try {
    const fetchedUser = await db.query.user.findFirst({
      where: eq(user.id, id),
    });

    if (!fetchedUser) {
      return c.json({ error: 'User not found' }, 404);
    }

    return c.json({ user: fetchedUser });
  } catch (error) {
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Update user
userRoutes.put('/:id', authMiddleware, async (c) => {
  const id = c.req.param('id');
  const currentUser = c.get('user') ;
  
  if (!id) {
    return c.json({ error: 'Invalid user ID' }, 400);
  }

  if (currentUser.id !== id) {
    return c.json({ error: 'Forbidden' }, 403);
  }

  try {
    const body = await c.req.json();
    const { name, email } = body;

    const updatedUser = await db
      .update(user)
      .set({
        name,
        email,
        updatedAt: new Date(),
      })
      .where(eq(user.id, id))
      .returning();

    return c.json({ user: updatedUser[0] });
  } catch (error) {
    return c.json({ error: 'Internal server error' }, 500);
  }
});

export { userRoutes };
