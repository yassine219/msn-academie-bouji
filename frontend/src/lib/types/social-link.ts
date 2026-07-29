/**
 * Social Link types - Exact mirror of backend DTOs
 * DO NOT add fields that don't exist in backend responses
 */

/**
 * Social platform enum - mirrors backend SocialPlatform enum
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
 * Social link public response - returned by GET /api/social-links/public
 */
export interface SocialLinkPublicResponseDto {
  platform: SocialPlatform;
  url: string;
}
