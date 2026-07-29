/**
 * Gallery Image Admin types - Exact mirror of backend DTOs
 * DO NOT add fields that don't exist in backend
 */

/**
 * Create gallery image request - sent to POST /gallery-images
 */
export interface CreateGalleryImageDto {
  title?: string;
  altText: string;
  imageUrl: string;
  thumbnailUrl?: string;
  order?: number;
}

/**
 * Update gallery image request - sent to PUT /gallery-images/:id
 */
export interface UpdateGalleryImageDto {
  title?: string;
  altText?: string;
  imageUrl?: string;
  thumbnailUrl?: string;
  order?: number;
  isActive?: boolean;
}

/**
 * Gallery image admin response - returned by admin endpoints
 */
export interface GalleryImageResponseDto {
  id: string;
  title: string | null;
  altText: string;
  imageUrl: string;
  thumbnailUrl: string | null;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Gallery image query filters
 */
export interface GalleryImageQueryDto {
  limit?: number;
  offset?: number;
}

/**
 * Reorder gallery image item
 */
export interface ReorderGalleryImageDto {
  id: string;
  order: number;
}
