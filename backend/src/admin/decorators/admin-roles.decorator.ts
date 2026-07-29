import { SetMetadata } from '@nestjs/common';
import { RoleName } from '../../common/constants/roles.constant';
import { ADMIN_ROLES_KEY } from '../guards/admin-roles.guard';

/**
 * Decorator to specify which admin roles can access an endpoint within the admin module.
 * Use this for fine-grained role control (e.g., restrict to SUPER_ADMIN only).
 * 
 * @param roles - Array of role names that are allowed
 * 
 * @example
 * // Only SUPER_ADMIN can delete
 * @AdminRoles(RoleName.SUPER_ADMIN)
 * @Delete(':id')
 * async delete(@Param('id') id: string) { }
 */
export const AdminRoles = (...roles: RoleName[]) => SetMetadata(ADMIN_ROLES_KEY, roles);
