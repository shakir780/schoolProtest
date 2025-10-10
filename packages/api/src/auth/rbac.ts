import { db } from '../db/client';
import { user, roles, permissions, userRoles, rolePermissions } from '../db/schema';
import { eq, and } from 'drizzle-orm';

export interface UserWithRoles {
  id: string;
  email: string;
  name: string;
  roles: Array<{
    id: string;
    name: string;
    description: string | null;
  }>;
  permissions: Array<{
    id: string;
    name: string;
    resource: string;
    action: string;
  }>;
}

/**
 * Get user with their roles and permissions
 */
export async function getUserWithRoles(userId: string): Promise<UserWithRoles | null> {
  try {
    // Get user with roles and permissions in a single query
    const userData = await db
      .select({
        userId: user.id,
        email: user.email,
        name: user.name,
        roleId: roles.id,
        roleName: roles.name,
        roleDescription: roles.description,
        permissionId: permissions.id,
        permissionName: permissions.name,
        permissionResource: permissions.resource,
        permissionAction: permissions.action,
      })
      .from(user)
      .leftJoin(userRoles, eq(user.id, userRoles.userId))
      .leftJoin(roles, eq(userRoles.roleId, roles.id))
      .leftJoin(rolePermissions, eq(roles.id, rolePermissions.roleId))
      .leftJoin(permissions, eq(rolePermissions.permissionId, permissions.id))
      .where(eq(user.id, userId));

    if (!userData.length) {
      return null;
    }

    // Group the results
    const userInfo = userData[0];
    const uniqueRoles = new Map();
    const uniquePermissions = new Map();

    userData.forEach(row => {
      if (row.roleId) {
        uniqueRoles.set(row.roleId, {
          id: row.roleId,
          name: row.roleName,
          description: row.roleDescription,
        });
      }
      
      if (row.permissionId) {
        uniquePermissions.set(row.permissionId, {
          id: row.permissionId,
          name: row.permissionName,
          resource: row.permissionResource,
          action: row.permissionAction,
        });
      }
    });

    return {
      id: userInfo.userId,
      email: userInfo.email,
      name: userInfo.name,
      roles: Array.from(uniqueRoles.values()),
      permissions: Array.from(uniquePermissions.values()),
    };
  } catch (error) {
    console.error('Error getting user with roles:', error);
    return null;
  }
}

/**
 * Check if user has a specific permission
 */
export async function hasPermission(userId: string, permissionName: string): Promise<boolean> {
  try {
    const userWithRoles = await getUserWithRoles(userId);
    if (!userWithRoles) {
      return false;
    }

    return userWithRoles.permissions.some(permission => permission.name === permissionName);
  } catch (error) {
    console.error('Error checking permission:', error);
    return false;
  }
}

/**
 * Check if user has any of the specified permissions
 */
export async function hasAnyPermission(userId: string, permissionNames: string[]): Promise<boolean> {
  try {
    const userWithRoles = await getUserWithRoles(userId);
    if (!userWithRoles) {
      return false;
    }

    return permissionNames.some(permissionName => 
      userWithRoles.permissions.some(permission => permission.name === permissionName)
    );
  } catch (error) {
    console.error('Error checking permissions:', error);
    return false;
  }
}

/**
 * Check if user has a specific role
 */
export async function hasRole(userId: string, roleName: string): Promise<boolean> {
  try {
    const userWithRoles = await getUserWithRoles(userId);
    if (!userWithRoles) {
      return false;
    }

    return userWithRoles.roles.some(role => role.name === roleName);
  } catch (error) {
    console.error('Error checking role:', error);
    return false;
  }
}

/**
 * Check if user has any of the specified roles
 */
export async function hasAnyRole(userId: string, roleNames: string[]): Promise<boolean> {
  try {
    const userWithRoles = await getUserWithRoles(userId);
    if (!userWithRoles) {
      return false;
    }

    return roleNames.some(roleName => 
      userWithRoles.roles.some(role => role.name === roleName)
    );
  } catch (error) {
    console.error('Error checking roles:', error);
    return false;
  }
}

/**
 * Get all users with a specific role
 */
export async function getUsersByRole(roleName: string): Promise<UserWithRoles[]> {
  try {
    const users = await db
      .select({
        userId: user.id,
        email: user.email,
        name: user.name,
        roleId: roles.id,
        roleName: roles.name,
        roleDescription: roles.description,
      })
      .from(user)
      .innerJoin(userRoles, eq(user.id, userRoles.userId))
      .innerJoin(roles, eq(userRoles.roleId, roles.id))
      .where(eq(roles.name, roleName));

    // Group by user
    const userMap = new Map<string, UserWithRoles>();
    
    for (const row of users) {
      if (!userMap.has(row.userId)) {
        userMap.set(row.userId, {
          id: row.userId,
          email: row.email,
          name: row.name,
          roles: [],
          permissions: [],
        });
      }
      
      userMap.get(row.userId)!.roles.push({
        id: row.roleId,
        name: row.roleName,
        description: row.roleDescription,
      });
    }

    // Get permissions for each user
    for (const [userId, userData] of userMap) {
      const userWithRoles = await getUserWithRoles(userId);
      if (userWithRoles) {
        userData.permissions = userWithRoles.permissions;
      }
    }

    return Array.from(userMap.values());
  } catch (error) {
    console.error('Error getting users by role:', error);
    return [];
  }
}

/**
 * Assign role to user
 */
export async function assignRoleToUser(userId: string, roleName: string): Promise<boolean> {
  try {
    // Get role ID
    const role = await db
      .select({ id: roles.id })
      .from(roles)
      .where(eq(roles.name, roleName))
      .limit(1);

    if (!role.length) {
      console.error(`Role not found: ${roleName}`);
      return false;
    }

    // Check if user already has this role
    const existingRole = await db
      .select({ id: userRoles.id })
      .from(userRoles)
      .where(and(
        eq(userRoles.userId, userId),
        eq(userRoles.roleId, role[0].id)
      ))
      .limit(1);

    if (existingRole.length > 0) {
      console.log(`User already has role: ${roleName}`);
      return true;
    }

    // Assign role
    await db.insert(userRoles).values({
      id: crypto.randomUUID(),
      userId: userId,
      roleId: role[0].id,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    console.log(`Successfully assigned role ${roleName} to user ${userId}`);
    return true;
  } catch (error) {
    console.error('Error assigning role to user:', error);
    return false;
  }
}

/**
 * Remove role from user
 */
export async function removeRoleFromUser(userId: string, roleName: string): Promise<boolean> {
  try {
    // Get role ID
    const role = await db
      .select({ id: roles.id })
      .from(roles)
      .where(eq(roles.name, roleName))
      .limit(1);

    if (!role.length) {
      console.error(`Role not found: ${roleName}`);
      return false;
    }

    // Remove role
    await db
      .delete(userRoles)
      .where(and(
        eq(userRoles.userId, userId),
        eq(userRoles.roleId, role[0].id)
      ));

    console.log(`Successfully removed role ${roleName} from user ${userId}`);
    return true;
  } catch (error) {
    console.error('Error removing role from user:', error);
    return false;
  }
}
