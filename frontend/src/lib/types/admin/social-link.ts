/**
 * Social Link Admin types - Exact mirror of backend DTOs
 * DO NOT add fields that don't exist in backend
 */

/**
 * Social platform enum - matches backend exactly
 */
export type SocialPlatform = 
  | 'FACEBOOK'
  | 'INSTAGRAM'
  | 'LINKEDIN'
  | 'YOUTUBE'
  | 'TIKTOK'
  | 'TWITTER'
  | 'WHATSAPP';

/**
 * Create social link request - sent to POST /social-links
 */
export interface CreateSocialLinkDto {
  platform: SocialPlatform;
  url: string;
  order?: number;
  isActive?: boolean;
}

/**
 * Update social link request - sent to PUT /social-links/:id
 */
export interface UpdateSocialLinkDto {
  platform?: SocialPlatform;
  url?: string;
  order?: number;
  isActive?: boolean;
}

/**
 * Social link admin response - returned by admin endpoints
 */
export interface SocialLinkResponseDto {
  id: string;
  platform: SocialPlatform;
  url: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Social link query filters
 */
export interface SocialLinkQueryDto {
  isActive?: boolean;
  platform?: SocialPlatform;
}

/**
 * Reorder social link item
 */
export interface ReorderSocialLinkDto {
  id: string;
  order: number;
}
