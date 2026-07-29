import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { RoleName, hasRolePermission } from '../constants/roles.constant';
import { AuthenticatedUser } from '../types/request.types';
import { MESSAGES } from '../constants/messages.constant';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Get required roles from decorator
    const requiredRoles = this.reflector.getAllAndOverride<RoleName[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // If no roles required, allow access
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user as AuthenticatedUser;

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
