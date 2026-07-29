/**
 * Gallery API
 * Fetch functions for gallery images
 */

import { apiFetch } from './config';
import type { GalleryImagePublicResponseDto, GalleryImagesPublicResponse } from '../types';

/**
 * GET /api/gallery-images/public
 * Fetch all active gallery images
 */
export async function getGalleryImages(limit?: number): Promise<GalleryImagesPublicResponse> {
  const params = limit ? `?limit=${limit}` : '';
  return apiFetch<GalleryImagesPublicResponse>(`/gallery-images/public${params}`);
}
