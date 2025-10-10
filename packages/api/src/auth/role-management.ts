import { db } from '../db/client';
import { user, roles, userRoles, rolePermissions, permissions } from '../db/schema';
import { eq, and } from 'drizzle-orm';

export interface UserRoleInfo {
  id: string;
  name: string;
  description: string | null;
  isActive: boolean;
  permissions: Array<{
    id: string;
    name: string;
    resource: string;
    action: string;
  }>;
}

/**
 * Get all roles available to a user
 */
export async function getUserAvailableRoles(userId: string): Promise<UserRoleInfo[]> {
  try {
    const userRolesData = await db
      .select({
        roleId: roles.id,
        roleName: roles.name,
        roleDescription: roles.description,
        permissionId: permissions.id,
        permissionName: permissions.name,
        permissionResource: permissions.resource,
        permissionAction: permissions.action,
      })
      .from(userRoles)
      .innerJoin(roles, eq(userRoles.roleId, roles.id))
      .leftJoin(rolePermissions, eq(roles.id, rolePermissions.roleId))
      .leftJoin(permissions, eq(rolePermissions.permissionId, permissions.id))
      .where(eq(userRoles.userId, userId));

    // Group by role
    const roleMap = new Map<string, UserRoleInfo>();
    
    for (const row of userRolesData) {
      if (!roleMap.has(row.roleId)) {
        roleMap.set(row.roleId, {
          id: row.roleId,
          name: row.roleName,
          description: row.roleDescription,
          isActive: false, // Will be set based on user's active role
          permissions: []
        });
      }
      
      if (row.permissionId) {
        const role = roleMap.get(row.roleId)!;
        role.permissions.push({
          id: row.permissionId,
          name: row.permissionName || 'Unknown Permission',
          resource: row.permissionResource || 'unknown',
          action: row.permissionAction || 'unknown',
        });
      }
    }

    return Array.from(roleMap.values());
  } catch (error) {
    console.error('Error getting user available roles:', error);
    return [];
  }
}

/**
 * Get user's current active role
 */
export async function getUserActiveRole(userId: string): Promise<UserRoleInfo | null> {
  try {
    const userData = await db
      .select({
        activeRoleId: user.activeRoleId,
        roleName: roles.name,
        roleDescription: roles.description,
      })
      .from(user)
      .leftJoin(roles, eq(user.activeRoleId, roles.id))
      .where(eq(user.id, userId))
      .limit(1);

    if (!userData.length || !userData[0].activeRoleId) {
      return null;
    }

    const activeRoleId = userData[0].activeRoleId;
    
    // Get permissions for the active role
    const rolePermissionsData = await db
      .select({
        permissionId: permissions.id,
        permissionName: permissions.name,
        permissionResource: permissions.resource,
        permissionAction: permissions.action,
      })
      .from(rolePermissions)
      .innerJoin(permissions, eq(rolePermissions.permissionId, permissions.id))
      .where(eq(rolePermissions.roleId, activeRoleId));

    return {
      id: activeRoleId,
      name: userData[0].roleName || 'Unknown Role',
      description: userData[0].roleDescription,
      isActive: true,
      permissions: rolePermissionsData.map(p => ({
        id: p.permissionId,
        name: p.permissionName,
        resource: p.permissionResource,
        action: p.permissionAction,
      }))
    };
  } catch (error) {
    console.error('Error getting user active role:', error);
    return null;
  }
}

/**
 * Set user's active role
 */
export async function setUserActiveRole(userId: string, roleId: string): Promise<boolean> {
  try {
    // Verify that the user has this role
    const userRole = await db
      .select()
      .from(userRoles)
      .where(and(
        eq(userRoles.userId, userId),
        eq(userRoles.roleId, roleId)
      ))
      .limit(1);

    if (!userRole.length) {
      console.error(`User ${userId} does not have role ${roleId}`);
      return false;
    }

    // Update user's active role
    await db
      .update(user)
      .set({ 
        activeRoleId: roleId,
        updatedAt: new Date()
      })
      .where(eq(user.id, userId));

    console.log(`Set active role ${roleId} for user ${userId}`);
    return true;
  } catch (error) {
    console.error('Error setting user active role:', error);
    return false;
  }
}

/**
 * Get user's available roles with current active role marked
 */
export async function getUserRolesWithActive(userId: string): Promise<{
  availableRoles: UserRoleInfo[];
  activeRole: UserRoleInfo | null;
}> {
  try {
    const [availableRoles, activeRole] = await Promise.all([
      getUserAvailableRoles(userId),
      getUserActiveRole(userId)
    ]);

    // Mark the active role in available roles
    if (activeRole) {
      const activeRoleIndex = availableRoles.findIndex(role => role.id === activeRole.id);
      if (activeRoleIndex !== -1) {
        availableRoles[activeRoleIndex].isActive = true;
      }
    }

    return {
      availableRoles,
      activeRole
    };
  } catch (error) {
    console.error('Error getting user roles with active:', error);
    return {
      availableRoles: [],
      activeRole: null
    };
  }
}

/**
 * Set default role for user (first available role)
 */
export async function setDefaultRoleForUser(userId: string): Promise<boolean> {
  try {
    const availableRoles = await getUserAvailableRoles(userId);
    
    if (availableRoles.length === 0) {
      console.error(`No roles found for user ${userId}`);
      return false;
    }

    // Set the first role as default
    const firstRole = availableRoles[0];
    return await setUserActiveRole(userId, firstRole.id);
  } catch (error) {
    console.error('Error setting default role for user:', error);
    return false;
  }
}
