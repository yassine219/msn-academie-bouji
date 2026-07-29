/**
 * Category Admin types - Exact mirror of backend DTOs
 * DO NOT add fields that don't exist in backend
 */

/**
 * Category status enum - matches backend
 */
export type CategoryStatus = 'ACTIVE' | 'INACTIVE';

/**
 * Create category request - sent to POST /categories
 */
export interface CreateCategoryDto {
  name: string;
  slug?: string;
  description?: string;
  imageUrl?: string;
  order?: number;
  status?: CategoryStatus;
}

/**
 * Update category request - sent to PUT /categories/:id
 */
export interface UpdateCategoryDto {
  name?: string;
  slug?: string;
  description?: string;
  imageUrl?: string;
  order?: number;
  status?: CategoryStatus;
}

/**
 * Category admin response - returned by admin endpoints
 */
export interface CategoryResponseDto {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  order: number;
  status: CategoryStatus;
  createdAt: string;
  updatedAt: string;
}

/**
 * Category query filters
 */
export interface CategoryQueryDto {
  status?: CategoryStatus;
  search?: string;
}

/**
 * Reorder category item
 */
export interface ReorderCategoryDto {
  id: string;
  order: number;
}
