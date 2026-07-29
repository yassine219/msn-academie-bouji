/**
 * Formations API
 * All fetch functions for formation endpoints
 */

import { apiFetch } from './config';
import type { FormationListItemDto, FormationPublicResponseDto } from '../types';

/**
 * GET /api/formations/public
 * Fetch all published formations for listing
 */
export async function getFormations(): Promise<FormationListItemDto[]> {
  return apiFetch<FormationListItemDto[]>('/formations/public');
}

/**
 * GET /api/formations/public/:slug
 * Fetch a single formation by slug
 */
export async function getFormationBySlug(
  slug: string
): Promise<FormationPublicResponseDto> {
  return apiFetch<FormationPublicResponseDto>(`/formations/public/${slug}`);
}

/**
 * GET /api/formations/public/by-category/:categorySlug
 * Fetch formations by category slug
 */
export async function getFormationsByCategory(
  categorySlug: string
): Promise<FormationListItemDto[]> {
  return apiFetch<FormationListItemDto[]>(
    `/formations/public/by-category/${categorySlug}`
  );
}
