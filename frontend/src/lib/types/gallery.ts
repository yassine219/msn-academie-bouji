/**
 * Gallery Image types - Exact mirror of backend DTOs
 * DO NOT add fields that don't exist in backend responses
 */

/**
 * Gallery image public response - returned by GET /api/gallery-images/public
 */
export interface GalleryImagePublicResponseDto {
  id: string;
  title: string | null;
  altText: string;
  imageUrl: string;
  thumbnailUrl: string | null;
  order: number;
}

/**
 * Gallery images list response with pagination
 */
export interface GalleryImagesPublicResponse {
  data: GalleryImagePublicResponseDto[];
  total: number;
}
