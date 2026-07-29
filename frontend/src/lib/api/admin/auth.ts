/**
 * Admin Auth API
 */

import type {
  LoginDto,
  LoginResponseDto,
  AuthUserResponseDto,
  ChangePasswordDto,
  RefreshTokenResponseDto,
} from '@/lib/types/admin';
import {
  publicPost,
  adminFetch,
  adminPost,
  setAuthToken,
  removeAuthToken,
  ApiError,
} from './config';

/**
 * Login admin user
 */
export async function login(data: LoginDto): Promise<LoginResponseDto> {
  const response = await publicPost<LoginResponseDto, LoginDto>('/auth/login', data);
  setAuthToken(response.accessToken);
  return response;
}

/**
 * Logout admin user
 */
export async function logout(): Promise<void> {
  try {
    await adminPost<void, Record<string, never>>('/auth/logout', {});
  } finally {
    removeAuthToken();
  }
}

/**
 * Get current user
 */
export async function getCurrentUser(): Promise<AuthUserResponseDto> {
  return adminFetch<AuthUserResponseDto>('/auth/me');
}

/**
 * Change password
 */
export async function changePassword(data: ChangePasswordDto): Promise<{ message: string }> {
  return adminPost<{ message: string }, ChangePasswordDto>('/auth/change-password', data);
}

/**
 * Refresh token
 */
export async function refreshToken(): Promise<RefreshTokenResponseDto> {
  const response = await adminPost<RefreshTokenResponseDto, Record<string, never>>('/auth/refresh', {});
  setAuthToken(response.accessToken);
  return response;
}

export { ApiError };
