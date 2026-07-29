import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { AuthenticatedUser } from '../../common/types/request.types';

/**
 * Audit result status
 */
export type AuditResult = 'SUCCESS' | 'DENIED' | 'ERROR';

/**
 * Structured audit log entry
 */
export interface AdminAuditLogEntry {
  timestamp: string;
  method: string;
  path: string;
  adminUserId: string | null;
  adminEmail: string | null;
  adminRole: string | null;
  result: AuditResult;
  statusCode: number;
  duration: number;
  ip: string;
  userAgent: string;
}

/**
 * Admin Audit Logging Interceptor
 * 
 * Logs ALL admin actions with structured audit entries.
 * Applied at the controller level for admin routes only.
 * 
 * Logged information:
 * - HTTP method and path
 * - Admin user ID, email, role
 * - Timestamp
 * - Result (SUCCESS / DENIED / ERROR)
 * - Request duration
 * - Client IP and User-Agent
 * 
 * Security notes:
 * - NO sensitive data is logged (passwords, tokens, request bodies)
 * - Logs go to console/stdout (no DB changes required)
 * - Can be piped to external logging services via stdout
 */
@Injectable()
export class AdminAuditInterceptor implements NestInterceptor {
  private readonly logger = new Logger('AdminAudit');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();
    const startTime = Date.now();

    const method = request.method;
    const path = request.url;
    const ip = this.extractClientIp(request);
    const userAgent = request.headers['user-agent'] || 'unknown';

    return next.handle().pipe(
      tap(() => {
        const duration = Date.now() - startTime;
        const user = request.user as AuthenticatedUser | undefined;
        
        this.logAuditEntry({
          timestamp: new Date().toISOString(),
          method,
          path,
          adminUserId: user?.id || null,
          adminEmail: user?.email || null,
          adminRole: user?.role || null,
          result: 'SUCCESS',
          statusCode: response.statusCode,
          duration,
          ip,
          userAgent,
        });
      }),
      catchError((error) => {
        const duration = Date.now() - startTime;
        const user = request.user as AuthenticatedUser | undefined;
        
        // Determine result based on error type
        const statusCode = error.status || error.statusCode || 500;
        let result: AuditResult = 'ERROR';
        
        if (statusCode === 401 || statusCode === 403) {
          result = 'DENIED';
        }

        this.logAuditEntry({
          timestamp: new Date().toISOString(),
          method,
          path,
          adminUserId: user?.id || null,
          adminEmail: user?.email || null,
          adminRole: user?.role || null,
          result,
          statusCode,
          duration,
          ip,
          userAgent,
        });

        throw error;
      }),
    );
  }

  /**
   * Log a structured audit entry
   */
  private logAuditEntry(entry: AdminAuditLogEntry): void {
    const logMessage = this.formatAuditLog(entry);
    
    switch (entry.result) {
      case 'SUCCESS':
        this.logger.log(logMessage);
        break;
      case 'DENIED':
        this.logger.warn(logMessage);
        break;
      case 'ERROR':
        this.logger.error(logMessage);
        break;
    }
  }

  /**
   * Format audit log entry for console output
   */
  private formatAuditLog(entry: AdminAuditLogEntry): string {
    const parts = [
      `[${entry.result}]`,
      `${entry.method} ${entry.path}`,
      `user=${entry.adminUserId || 'anonymous'}`,
      `role=${entry.adminRole || 'none'}`,
      `status=${entry.statusCode}`,
      `duration=${entry.duration}ms`,
      `ip=${entry.ip}`,
    ];
    
    return parts.join(' | ');
  }

  /**
   * Extract client IP from request (handles proxies)
   */
  private extractClientIp(request: any): string {
    // Check for forwarded headers (proxy/load balancer)
    const forwardedFor = request.headers['x-forwarded-for'];
    if (forwardedFor) {
      // Take first IP if multiple
      return forwardedFor.split(',')[0].trim();
    }
    
    // Check for real IP header (nginx)
    const realIp = request.headers['x-real-ip'];
    if (realIp) {
      return realIp;
    }
    
    // Fall back to connection IP
    return request.ip || request.connection?.remoteAddress || 'unknown';
  }
}
