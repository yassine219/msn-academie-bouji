/**
 * Admin Social Links API
 */

import type {
  SocialLinkResponseDto,
  CreateSocialLinkDto,
  UpdateSocialLinkDto,
  SocialLinkQueryDto,
  ReorderSocialLinkDto,
} from '@/lib/types/admin';
import { adminFetch, adminPost, adminPut, adminPatch, adminDelete } from './config';

/**
 * Get all social links (admin)
 */
export async function getSocialLinks(query?: SocialLinkQueryDto): Promise<SocialLinkResponseDto[]> {
  return adminFetch<SocialLinkResponseDto[]>('/social-links', query as Record<string, string | number | boolean | undefined>);
}

/**
 * Get social link by ID
 */
export async function getSocialLinkById(id: string): Promise<SocialLinkResponseDto> {
  return adminFetch<SocialLinkResponseDto>(`/social-links/${id}`);
}

/**
 * Create social link
 */
export async function createSocialLink(data: CreateSocialLinkDto): Promise<SocialLinkResponseDto> {
  return adminPost<SocialLinkResponseDto, CreateSocialLinkDto>('/social-links', data);
}

/**
 * Update social link
 */
export async function updateSocialLink(id: string, data: UpdateSocialLinkDto): Promise<SocialLinkResponseDto> {
  return adminPut<SocialLinkResponseDto, UpdateSocialLinkDto>(`/social-links/${id}`, data);
}

/**
 * Delete social link
 */
export async function deleteSocialLink(id: string): Promise<void> {
  return adminDelete(`/social-links/${id}`);
}

/**
 * Toggle social link active status
 */
export async function toggleSocialLinkActive(id: string): Promise<SocialLinkResponseDto> {
  return adminPatch<SocialLinkResponseDto>(`/social-links/${id}/toggle`);
}

/**
 * Reorder social links
 */
export async function reorderSocialLinks(data: ReorderSocialLinkDto): Promise<SocialLinkResponseDto[]> {
  return adminPost<SocialLinkResponseDto[], ReorderSocialLinkDto>('/social-links/reorder', data);
}
