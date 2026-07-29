import {
  Injectable,
  ExecutionContext,
} from '@nestjs/common';
import { ThrottlerGuard, ThrottlerException } from '@nestjs/throttler';
import { ConfigService } from '@nestjs/config';

/**
 * Admin-specific rate limiting guard.
 * 
 * Applies stricter rate limits to /api/admin/* routes:
 * - 30 requests per minute per IP (sliding window)
 * - Returns 429 Too Many Requests on exceeded limit
 * 
 * This guard is applied at the controller level for admin routes only,
 * ensuring public APIs are NOT affected.
 * 
 * Security rationale:
 * - Prevents brute force attacks on admin endpoints
 * - Limits damage from compromised admin tokens
 * - Reduces load from automated attacks
 */
@Injectable()
export class AdminThrottlerGuard extends ThrottlerGuard {
  constructor(
    private readonly configService: ConfigService,
  ) {
    super(
      {
        throttlers: [
          {
            ttl: 60000, // 1 minute window
            limit: 30,  // 30 requests per minute
          },
        ],
      },
      {} as any, // storageService will be injected by parent
      {} as any, // reflector will be injected by parent
    );
  }

  /**
   * Override to get admin-specific rate limit config
   */
  protected async getLimit(context: ExecutionContext): Promise<number> {
    return this.configService.get<number>('throttler.adminLimit', 30);
  }

  /**
   * Override to get admin-specific TTL config
   */
  protected async getTtl(context: ExecutionContext): Promise<number> {
    return this.configService.get<number>('throttler.adminTtl', 60000);
  }

  /**
   * Override to customize the error response
   */
  protected throwThrottlingException(context: ExecutionContext): Promise<void> {
    throw new ThrottlerException('Admin rate limit exceeded. Please try again later.');
  }

  /**
   * Generate a unique key based on IP address for admin routes
   */
  protected async getTracker(req: Record<string, any>): Promise<string> {
    const ip = req.ip || req.connection?.remoteAddress || 'unknown';
    return `admin_${ip}`;
  }
}
