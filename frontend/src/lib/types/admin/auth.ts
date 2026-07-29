/**
 * Admin Auth types - Exact mirror of backend DTOs
 * DO NOT add fields that don't exist in backend
 */

/**
 * Login request - sent to POST /auth/login
 */
export interface LoginDto {
  email: string;
  password: string;
}

/**
 * Role in user response
 */
export interface RoleInUser {
  id: string;
  name: string;
}

/**
 * Auth user response - returned by GET /auth/me
 */
export interface AuthUserResponseDto {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: RoleInUser;
  isActive: boolean;
  lastLoginAt: string | null;
  createdAt: string;
}

/**
 * Login response - returned by POST /auth/login
 */
export interface LoginResponseDto {
  accessToken: string;
  expiresIn: string;
  user: AuthUserResponseDto;
}

/**
 * Change password request - sent to POST /auth/change-password
 */
export interface ChangePasswordDto {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

/**
 * Refresh token response
 */
export interface RefreshTokenResponseDto {
  accessToken: string;
  expiresIn: string;
}
