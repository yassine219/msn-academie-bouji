/**
 * Formation Admin types - Exact mirror of backend DTOs
 * DO NOT add fields that don't exist in backend
 */

/**
 * Formation status enum - matches backend
 */
export type FormationStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

/**
 * Create formation request - sent to POST /formations
 */
export interface CreateFormationDto {
  title: string;
  slug?: string;
  shortDescription?: string;
  description: string;
  imageUrl?: string;
  duration?: string;
  prerequisites?: string;
  objectives?: string;
  targetAudience?: string;
  price: number;
  currency?: string;
  status?: FormationStatus;
  order?: number;
  categoryId?: string;
}

/**
 * Update formation request - sent to PUT /formations/:id
 * All fields optional and can be null
 */
export interface UpdateFormationDto {
  title?: string | null;
  slug?: string | null;
  shortDescription?: string | null;
  description?: string | null;
  imageUrl?: string | null;
  duration?: string | null;
  prerequisites?: string | null;
  objectives?: string | null;
  targetAudience?: string | null;
  price?: number | null;
  currency?: string | null;
  status?: FormationStatus | null;
  order?: number | null;
  categoryId?: string | null;
}

/**
 * Formation admin response - returned by admin endpoints
 */
export interface FormationResponseDto {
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
  status: FormationStatus;
  publishedAt: string | null;
  order: number;
  createdAt: string;
  updatedAt: string;
  categories: { id: string; name: string; slug: string }[];
}

/**
 * Formation query filters
 */
export interface FormationQueryDto {
  status?: FormationStatus;
  search?: string;
}

/**
 * Reorder formation item
 */
export interface ReorderFormationDto {
  id: string;
  order: number;
}
