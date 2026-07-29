/**
 * Admin Gallery Images API
 */

import type {
  GalleryImageResponseDto,
  CreateGalleryImageDto,
  UpdateGalleryImageDto,
  GalleryImageQueryDto,
  ReorderGalleryImageDto,
} from '@/lib/types/admin';
import { adminFetch, adminPost, adminPut, adminPatch, adminDelete } from './config';

/**
 * Get all gallery images (admin)
 */
export async function getGalleryImages(query?: GalleryImageQueryDto): Promise<GalleryImageResponseDto[]> {
  return adminFetch<GalleryImageResponseDto[]>('/gallery-images', query as Record<string, string | number | boolean | undefined>);
}

/**
 * Get gallery image by ID
 */
export async function getGalleryImageById(id: string): Promise<GalleryImageResponseDto> {
  return adminFetch<GalleryImageResponseDto>(`/gallery-images/${id}`);
}

/**
 * Create gallery image
 */
export async function createGalleryImage(data: CreateGalleryImageDto): Promise<GalleryImageResponseDto> {
  return adminPost<GalleryImageResponseDto, CreateGalleryImageDto>('/gallery-images', data);
}

/**
 * Update gallery image
 */
export async function updateGalleryImage(id: string, data: UpdateGalleryImageDto): Promise<GalleryImageResponseDto> {
  return adminPut<GalleryImageResponseDto, UpdateGalleryImageDto>(`/gallery-images/${id}`, data);
}

/**
 * Delete gallery image
 */
export async function deleteGalleryImage(id: string): Promise<void> {
  return adminDelete(`/gallery-images/${id}`);
}

/**
 * Toggle gallery image active status
 */
export async function toggleGalleryImageActive(id: string): Promise<GalleryImageResponseDto> {
  return adminPatch<GalleryImageResponseDto>(`/gallery-images/${id}/toggle-active`);
}

/**
 * Reorder gallery images
 */
export async function reorderGalleryImages(data: ReorderGalleryImageDto): Promise<GalleryImageResponseDto[]> {
  return adminPost<GalleryImageResponseDto[], ReorderGalleryImageDto>('/gallery-images/reorder', data);
}
