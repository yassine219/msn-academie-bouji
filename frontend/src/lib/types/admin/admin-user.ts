/**
 * Admin User types - Exact mirror of backend DTOs
 * DO NOT add fields that don't exist in backend
 */

import { RoleInUser } from './auth';

/**
 * Create admin user request - sent to POST /admin/users
 */
export interface CreateAdminUserDto {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  roleId: string;
}

/**
 * Update admin user request - sent to PATCH /admin/users/:id
 */
export interface UpdateAdminUserDto {
  email?: string;
  firstName?: string;
  lastName?: string;
  roleId?: string;
  isActive?: boolean;
}

/**
 * Update profile request - sent to PATCH /admin/profile
 */
export interface UpdateProfileDto {
  firstName?: string;
  lastName?: string;
}

/**
 * Admin user response - returned by admin endpoints
 */
export interface AdminUserResponseDto {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: RoleInUser;
  isActive: boolean;
  lastLoginAt: string | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * Pagination meta
 */
export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

/**
 * Admin user list response with pagination
 */
export interface AdminUserListResponseDto {
  data: AdminUserResponseDto[];
  meta: PaginationMeta;
}

/**
 * Admin user query filters
 */
export interface AdminUserQueryDto {
  search?: string;
  isActive?: boolean;
  roleId?: string;
  sortBy?: string;
  page?: number;
  limit?: number;
  sortOrder?: 'asc' | 'desc';
}

/**
 * Role response
 */
export interface RoleResponseDto {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}
