import { Next } from 'hono';
import { auth } from '../auth/config';
import { AppContext } from '../types/context';
import { getUserActiveRole } from '../auth/role-management';

export async function authMiddleware(c: AppContext, next: Next): Promise<Response | void> {
  try {
    const session = await auth.api.getSession({
      headers: c.req.raw.headers,
    });

    if (!session) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    // Get user's active role with permissions
    const activeRole = await getUserActiveRole(session.user.id);
    
    if (!activeRole) {
      return c.json({ 
        error: 'No active role set. Please select a role to continue.',
        code: 'NO_ACTIVE_ROLE'
      }, 403);
    }

    // Set enhanced user context with active role and permissions
    c.set('user', {
      ...session.user,
      activeRole: activeRole.name,
      roles: [activeRole.name], // Current active role
      permissions: activeRole.permissions.map(permission => permission.name)
    });
    c.set('session', session);
    await next();
  } catch (error) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
}

/**
 * Role-based authorization middleware
 */
export function requireRole(requiredRoles: string[]) {
  return async (c: AppContext, next: Next): Promise<Response | void> => {
    const user = c.get('user');
    
    if (!user || !user.roles) {
      return c.json({ error: 'Authentication required' }, 401);
    }

    const hasRequiredRole = requiredRoles.some(role => user.roles?.includes(role));
    
    if (!hasRequiredRole) {
      return c.json({
        error: `Access denied. Required roles: ${requiredRoles.join(', ')}`
      }, 403);
    }

    await next();
  };
}

/**
 * Permission-based authorization middleware
 */
export function requirePermission(requiredPermissions: string[]) {
  return async (c: AppContext, next: Next): Promise<Response | void> => {
    const user = c.get('user');
    
    if (!user || !user.permissions) {
      return c.json({ error: 'Authentication required' }, 401);
    }

    const hasRequiredPermission = requiredPermissions.some(permission => 
      user.permissions?.includes(permission)
    );
    
    if (!hasRequiredPermission) {
      return c.json({
        error: `Access denied. Required permissions: ${requiredPermissions.join(', ')}`
      }, 403);
    }

    await next();
  };
}

/**
 * Admin-only middleware
 */
export const requireAdmin = requireRole(['Admin']);

/**
 * Instructor or Admin middleware
 */
export const requireInstructorOrAdmin = requireRole(['Instructor', 'Admin']);

/**
 * Any authenticated user (Student, Instructor, Admin)
 */
export const requireAuth = authMiddleware;