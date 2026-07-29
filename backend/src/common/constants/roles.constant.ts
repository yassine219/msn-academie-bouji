/**
 * Role names for RBAC
 * Matches Prisma enum RoleName
 */
export enum RoleName {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  EDITOR = 'EDITOR',
}

/**
 * Role hierarchy levels
 * Higher number = more permissions
 */
export const ROLE_HIERARCHY: Record<RoleName, number> = {
  [RoleName.SUPER_ADMIN]: 3,
  [RoleName.ADMIN]: 2,
  [RoleName.EDITOR]: 1,
};

/**
 * Check if a role has at least the required permission level
 */
export function hasRolePermission(userRole: RoleName, requiredRole: RoleName): boolean {
  return ROLE_HIERARCHY[userRole] >= ROLE_HIERARCHY[requiredRole];
}
