/**
 * Central type exports
 * All types mirror backend DTOs exactly
 */

export type {
  FormationListItemDto,
  FormationPublicResponseDto,
} from './formation';

export type { CategoryPublicResponseDto } from './category';

export type { CenterInfoPublicResponseDto } from './center-info';

export type { GalleryImagePublicResponseDto, GalleryImagesPublicResponse } from './gallery';

export type { SocialPlatform, SocialLinkPublicResponseDto } from './social-link';

export type { CreateContactDto, ContactSubmitResponse, ContactResponseDto } from './contact';
