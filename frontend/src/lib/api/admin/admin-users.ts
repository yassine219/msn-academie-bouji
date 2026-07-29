/**
 * Admin Users API (SUPER_ADMIN only)
 */

import type {
  AdminUserResponseDto,
  AdminUserListResponseDto,
  CreateAdminUserDto,
  UpdateAdminUserDto,
  UpdateProfileDto,
  AdminUserQueryDto,
  RoleResponseDto,
} from '@/lib/types/admin';
import { adminFetch, adminPost, adminPut, adminPatch, adminDelete } from './config';

/**
 * Get all admin users (SUPER_ADMIN only)
 */
export async function getAdminUsers(query?: AdminUserQueryDto): Promise<AdminUserListResponseDto> {
  return adminFetch<AdminUserListResponseDto>('/admin-users', query as Record<string, string | number | boolean | undefined>);
}

/**
 * Get admin user by ID
 */
export async function getAdminUserById(id: string): Promise<AdminUserResponseDto> {
  return adminFetch<AdminUserResponseDto>(`/admin-users/${id}`);
}

/**
 * Create admin user (SUPER_ADMIN only)
 */
export async function createAdminUser(data: CreateAdminUserDto): Promise<AdminUserResponseDto> {
  return adminPost<AdminUserResponseDto, CreateAdminUserDto>('/admin-users', data);
}

/**
 * Update admin user (SUPER_ADMIN only)
 */
export async function updateAdminUser(id: string, data: UpdateAdminUserDto): Promise<AdminUserResponseDto> {
  return adminPut<AdminUserResponseDto, UpdateAdminUserDto>(`/admin-users/${id}`, data);
}

/**
 * Delete admin user (SUPER_ADMIN only)
 */
export async function deleteAdminUser(id: string): Promise<void> {
  return adminDelete(`/admin-users/${id}`);
}

/**
 * Update own profile
 */
export async function updateProfile(data: UpdateProfileDto): Promise<AdminUserResponseDto> {
  return adminPatch<AdminUserResponseDto, UpdateProfileDto>('/admin-users/profile', data);
}

/**
 * Get all roles
 */
export async function getRoles(): Promise<RoleResponseDto[]> {
  return adminFetch<RoleResponseDto[]>('/roles');
}
