import { SetMetadata } from '@nestjs/common';
import { RoleName } from '../constants/roles.constant';

export const ROLES_KEY = 'roles';

/**
 * Decorator to specify which roles can access an endpoint
 * @param roles - Array of role names that are allowed
 */
export const Roles = (...roles: RoleName[]) => SetMetadata(ROLES_KEY, roles);
