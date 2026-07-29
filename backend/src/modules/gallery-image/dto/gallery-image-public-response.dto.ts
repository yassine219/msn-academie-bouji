import { GalleryImage } from '@prisma/client';

/**
 * Public response DTO - excludes admin-only fields
 */
export class GalleryImagePublicResponseDto {
  id: string;
  title: string | null;
  altText: string;
  imageUrl: string;
  thumbnailUrl: string | null;
  order: number;

  constructor(galleryImage: GalleryImage) {
    this.id = galleryImage.id;
    this.title = galleryImage.title;
    this.altText = galleryImage.altText;
    this.imageUrl = galleryImage.imageUrl;
    this.thumbnailUrl = galleryImage.thumbnailUrl;
    this.order = galleryImage.order;
  }

  static fromEntity(galleryImage: GalleryImage): GalleryImagePublicResponseDto {
    return new GalleryImagePublicResponseDto(galleryImage);
  }

  static fromEntities(galleryImages: GalleryImage[]): GalleryImagePublicResponseDto[] {
    return galleryImages.map((gi) => GalleryImagePublicResponseDto.fromEntity(gi));
  }
}
