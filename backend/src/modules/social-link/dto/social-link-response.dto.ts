import { SocialLink, SocialPlatform } from '@prisma/client';

export class SocialLinkResponseDto {
  id: string;
  platform: SocialPlatform;
  url: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;

  constructor(socialLink: SocialLink) {
    this.id = socialLink.id;
    this.platform = socialLink.platform;
    this.url = socialLink.url;
    this.order = socialLink.order;
    this.isActive = socialLink.isActive;
    this.createdAt = socialLink.createdAt;
    this.updatedAt = socialLink.updatedAt;
  }

  static fromEntity(socialLink: SocialLink): SocialLinkResponseDto {
    return new SocialLinkResponseDto(socialLink);
  }

  static fromEntities(socialLinks: SocialLink[]): SocialLinkResponseDto[] {
    return socialLinks.map((sl) => SocialLinkResponseDto.fromEntity(sl));
  }
}

/**
 * Simplified public response for frontend display
 */
export class SocialLinkPublicResponseDto {
  platform: SocialPlatform;
  url: string;

  constructor(socialLink: SocialLink) {
    this.platform = socialLink.platform;
    this.url = socialLink.url;
  }

  static fromEntity(socialLink: SocialLink): SocialLinkPublicResponseDto {
    return new SocialLinkPublicResponseDto(socialLink);
  }

  static fromEntities(socialLinks: SocialLink[]): SocialLinkPublicResponseDto[] {
    return socialLinks.map((sl) => SocialLinkPublicResponseDto.fromEntity(sl));
  }
}
