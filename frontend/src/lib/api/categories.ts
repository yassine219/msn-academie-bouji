/**
 * Categories API
 * All fetch functions for category endpoints
 */

import { apiFetch } from './config';
import type { CategoryPublicResponseDto } from '../types';

/**
 * GET /api/categories/public
 * Fetch all active categories
 */
export async function getCategories(): Promise<CategoryPublicResponseDto[]> {
  return apiFetch<CategoryPublicResponseDto[]>('/categories/public');
}

/**
 * GET /api/categories/public/:slug
 * Fetch a single category by slug
 */
export async function getCategoryBySlug(
  slug: string
): Promise<CategoryPublicResponseDto> {
  return apiFetch<CategoryPublicResponseDto>(`/categories/public/${slug}`);
}
