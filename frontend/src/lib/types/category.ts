/**
 * Category types - Exact mirror of backend DTOs
 * DO NOT add fields that don't exist in backend responses
 */

/**
 * Category public response - returned by GET /api/categories/public
 * and GET /api/categories/public/:slug
 */
export interface CategoryPublicResponseDto {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
}
