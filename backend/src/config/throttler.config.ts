import { registerAs } from '@nestjs/config';

/**
 * Throttler (Rate Limiting) Configuration
 * All values configurable via ENV
 */
export const throttlerConfig = registerAs('throttler', () => ({
  // Public contact endpoint: 5 requests per minute
  contactTtl: parseInt(process.env.THROTTLE_CONTACT_TTL || '60000', 10),
  contactLimit: parseInt(process.env.THROTTLE_CONTACT_LIMIT || '5', 10),

  // Public endpoints (gallery, formations): 30 requests per minute
  publicTtl: parseInt(process.env.THROTTLE_PUBLIC_TTL || '60000', 10),
  publicLimit: parseInt(process.env.THROTTLE_PUBLIC_LIMIT || '30', 10),

  // Admin endpoints: 30 requests per minute (security hardened)
  adminTtl: parseInt(process.env.THROTTLE_ADMIN_TTL || '60000', 10),
  adminLimit: parseInt(process.env.THROTTLE_ADMIN_LIMIT || '30', 10),

  // Default global: 60 requests per minute
  defaultTtl: parseInt(process.env.THROTTLE_DEFAULT_TTL || '60000', 10),
  defaultLimit: parseInt(process.env.THROTTLE_DEFAULT_LIMIT || '60', 10),
}));
