/**
 * Formation types - Exact mirror of backend DTOs
 * DO NOT add fields that don't exist in backend responses
 */

/**
 * Formation list item - returned by GET /api/formations/public
 * and GET /api/formations/public/by-category/:categorySlug
 */
export interface FormationListItemDto {
  id: string;
  title: string;
  slug: string;
  shortDescription: string | null;
  imageUrl: string | null;
  duration: string | null;
  price: number;
  currency: string;
  categoryId: string | null;
  categoryName: string | null;
  categorySlug: string | null;
}

/**
 * Formation detail - returned by GET /api/formations/public/:slug
 */
export interface FormationPublicResponseDto {
  id: string;
  title: string;
  slug: string;
  shortDescription: string | null;
  description: string;
  imageUrl: string | null;
  duration: string | null;
  prerequisites: string | null;
  objectives: string | null;
  targetAudience: string | null;
  price: number;
  currency: string;
  categoryId: string | null;
  categoryName: string | null;
  categorySlug: string | null;
}
