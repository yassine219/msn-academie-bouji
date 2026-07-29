import { Request } from 'express';

/**
 * JWT payload structure
 */
export interface JwtPayload {
  sub: string; // User ID (UUID)
  email: string;
  role: string;
  iat?: number;
  exp?: number;
}

/**
 * Authenticated user attached to request
 */
export interface AuthenticatedUser {
  id: string;
  email: string;
  role: string;
  firstName: string;
  lastName: string;
}

/**
 * Express request with authenticated user
 */
export interface AuthenticatedRequest extends Request {
  user: AuthenticatedUser;
}
