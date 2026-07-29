/**
 * Admin Categories API
 */

import type {
  CategoryResponseDto,
  CreateCategoryDto,
  UpdateCategoryDto,
  CategoryQueryDto,
  ReorderCategoryDto,
} from '@/lib/types/admin';
import { adminFetch, adminPost, adminPut, adminPatch, adminDelete } from './config';

/**
 * Get all categories (admin)
 */
export async function getCategories(query?: CategoryQueryDto): Promise<CategoryResponseDto[]> {
  return adminFetch<CategoryResponseDto[]>('/categories', query as Record<string, string | number | boolean | undefined>);
}

/**
 * Get category by ID
 */
export async function getCategoryById(id: string): Promise<CategoryResponseDto> {
  return adminFetch<CategoryResponseDto>(`/categories/${id}`);
}

/**
 * Create category
 */
export async function createCategory(data: CreateCategoryDto): Promise<CategoryResponseDto> {
  return adminPost<CategoryResponseDto, CreateCategoryDto>('/categories', data);
}

/**
 * Update category
 */
export async function updateCategory(id: string, data: UpdateCategoryDto): Promise<CategoryResponseDto> {
  return adminPut<CategoryResponseDto, UpdateCategoryDto>(`/categories/${id}`, data);
}

/**
 * Delete category
 */
export async function deleteCategory(id: string): Promise<void> {
  return adminDelete(`/categories/${id}`);
}

/**
 * Toggle category status (ACTIVE/INACTIVE)
 */
export async function toggleCategoryStatus(id: string): Promise<CategoryResponseDto> {
  return adminPatch<CategoryResponseDto>(`/categories/${id}/toggle`);
}

/**
 * Reorder categories
 */
export async function reorderCategories(data: ReorderCategoryDto): Promise<CategoryResponseDto[]> {
  return adminPost<CategoryResponseDto[], ReorderCategoryDto>('/categories/reorder', data);
}
