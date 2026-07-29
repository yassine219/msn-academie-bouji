import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService, TokenExpiredError, JsonWebTokenError } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { JwtPayload, AuthenticatedUser } from '../../common/types/request.types';
import { RoleName } from '../../common/constants/roles.constant';
import { MESSAGES } from '../../common/constants/messages.constant';

/**
 * Token validation error types for audit purposes
 */
type TokenError = 
  | 'MISSING_TOKEN'
  | 'EXPIRED_TOKEN'
  | 'INVALID_SIGNATURE'
  | 'MALFORMED_TOKEN'
  | 'MISSING_CLAIMS'
  | 'USER_NOT_FOUND'
  | 'USER_INACTIVE'
  | 'INSUFFICIENT_ROLE';

/**
 * Guard that ensures the user is authenticated AND has admin-level access (ADMIN or SUPER_ADMIN).
 * This guard is specifically designed for the /api/admin/* route boundary.
 * 
 * Security features:
 * - Clear 401 vs 403 differentiation
 * - Explicit handling of token abuse scenarios
 * - Audit logging for security events
 * - No stack traces leaked to client
 * 
 * Usage: Apply at controller level for all admin controllers
 * @example
 * @Controller('admin/formations')
 * @UseGuards(AdminAuthGuard)
 * export class AdminFormationsController { }
 */
@Injectable()
export class AdminAuthGuard implements CanActivate {
  private readonly logger = new Logger('AdminAuthGuard');
  private readonly adminRoles: string[] = [RoleName.ADMIN, RoleName.SUPER_ADMIN];

  constructor(
    private readonly reflector: Reflector,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);
    const clientIp = this.extractClientIp(request);

    // No token = 401 Unauthorized
    if (!token) {
      this.logSecurityEvent('MISSING_TOKEN', null, clientIp);
      throw new UnauthorizedException(MESSAGES.AUTH.UNAUTHORIZED);
    }

    let payload: JwtPayload;

    try {
      // Verify JWT token
      payload = await this.jwtService.verifyAsync<JwtPayload>(token, {
        secret: this.configService.get<string>('jwt.secret'),
      });
    } catch (error) {
      // Handle specific token errors
      if (error instanceof TokenExpiredError) {
        this.logSecurityEvent('EXPIRED_TOKEN', null, clientIp);
        throw new UnauthorizedException(MESSAGES.AUTH.TOKEN_EXPIRED);
      }
      
      if (error instanceof JsonWebTokenError) {
        this.logSecurityEvent('INVALID_SIGNATURE', null, clientIp);
        throw new UnauthorizedException(MESSAGES.AUTH.TOKEN_INVALID);
      }

      // Generic token error
      this.logSecurityEvent('MALFORMED_TOKEN', null, clientIp);
      throw new UnauthorizedException(MESSAGES.AUTH.TOKEN_INVALID);
    }

    // Validate required claims exist
    if (!payload.sub || !payload.email || !payload.role) {
      this.logSecurityEvent('MISSING_CLAIMS', payload.sub || null, clientIp);
      throw new UnauthorizedException(MESSAGES.AUTH.TOKEN_INVALID);
    }

    // Validate user exists and is active
    const user = await this.prisma.adminUser.findUnique({
      where: { id: payload.sub },
      include: { role: true },
    });

    if (!user) {
      this.logSecurityEvent('USER_NOT_FOUND', payload.sub, clientIp);
      throw new UnauthorizedException(MESSAGES.AUTH.UNAUTHORIZED);
    }

    if (!user.isActive) {
      this.logSecurityEvent('USER_INACTIVE', payload.sub, clientIp);
      throw new UnauthorizedException(MESSAGES.AUTH.ACCOUNT_DEACTIVATED);
    }

    // Check if user has admin-level role (ADMIN or SUPER_ADMIN)
    // This is a 403 Forbidden - user is authenticated but lacks permission
    if (!this.adminRoles.includes(user.role.name)) {
      this.logSecurityEvent('INSUFFICIENT_ROLE', payload.sub, clientIp);
      throw new ForbiddenException(MESSAGES.AUTH.FORBIDDEN);
    }

    // Attach authenticated user to request
    const authenticatedUser: AuthenticatedUser = {
      id: user.id,
      email: user.email,
      role: user.role.name,
      firstName: user.firstName,
      lastName: user.lastName,
    };

    request.user = authenticatedUser;
    return true;
  }

  /**
   * Extract Bearer token from Authorization header
   */
  private extractTokenFromHeader(request: any): string | undefined {
    const authHeader = request.headers.authorization;
    if (!authHeader) {
      return undefined;
    }

    const [type, token] = authHeader.split(' ');
    return type === 'Bearer' ? token : undefined;
  }

  /**
   * Extract client IP from request (handles proxies)
   */
  private extractClientIp(request: any): string {
    const forwardedFor = request.headers['x-forwarded-for'];
    if (forwardedFor) {
      return forwardedFor.split(',')[0].trim();
    }
    return request.ip || request.connection?.remoteAddress || 'unknown';
  }

  /**
   * Log security event for audit trail
   * No sensitive data (tokens, passwords) is logged
   */
  private logSecurityEvent(
    errorType: TokenError,
    userId: string | null,
    clientIp: string,
  ): void {
    const logEntry = {
      type: 'ADMIN_AUTH_FAILURE',
      reason: errorType,
      userId: userId || 'unknown',
      ip: clientIp,
      timestamp: new Date().toISOString(),
    };

    this.logger.warn(`Auth failure: ${JSON.stringify(logEntry)}`);
  }
}
