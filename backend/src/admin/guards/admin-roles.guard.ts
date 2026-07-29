import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RoleName, hasRolePermission } from '../../common/constants/roles.constant';
import { AuthenticatedUser } from '../../common/types/request.types';
import { MESSAGES } from '../../common/constants/messages.constant';

export const ADMIN_ROLES_KEY = 'adminRoles';

/**
 * Guard for fine-grained role control within admin routes.
 * Use this to restrict certain admin endpoints to specific roles (e.g., SUPER_ADMIN only).
 * 
 * This guard should be used AFTER AdminAuthGuard.
 * 
 * Usage:
 * @example
 * @AdminRoles(RoleName.SUPER_ADMIN)
 * @Delete(':id')
 * async delete(@Param('id') id: string) { }
 */
@Injectable()
export class AdminRolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Get required roles from decorator
    const requiredRoles = this.reflector.getAllAndOverride<RoleName[]>(ADMIN_ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // If no specific roles required, allow access (AdminAuthGuard already verified admin access)
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user as AuthenticatedUser;

    // User should already be attached by AdminAuthGuard
    if (!user || !user.role) {
      throw new ForbiddenException(MESSAGES.AUTH.FORBIDDEN);
    }

    const userRole = user.role as RoleName;

    // Check if user has any of the required roles (using hierarchy)
    const hasPermission = requiredRoles.some((requiredRole) =>
      hasRolePermission(userRole, requiredRole),
    );

    if (!hasPermission) {
      throw new ForbiddenException(MESSAGES.AUTH.FORBIDDEN);
    }

    return true;
  }
}
