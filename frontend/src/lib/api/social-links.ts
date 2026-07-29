/**
 * Social Links API
 * Fetch functions for social media links
 */

import { apiFetch } from './config';
import type { SocialLinkPublicResponseDto } from '../types';

/**
 * GET /api/social-links/public
 * Fetch all active social links
 */
export async function getSocialLinks(): Promise<SocialLinkPublicResponseDto[]> {
  return apiFetch<SocialLinkPublicResponseDto[]>('/social-links/public');
}
