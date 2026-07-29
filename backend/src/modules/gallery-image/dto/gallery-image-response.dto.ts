import { GalleryImage } from '@prisma/client';

export class GalleryImageResponseDto {
  id: string;
  title: string | null;
  altText: string;
  imageUrl: string;
  thumbnailUrl: string | null;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;

  constructor(galleryImage: GalleryImage) {
    this.id = galleryImage.id;
    this.title = galleryImage.title;
    this.altText = galleryImage.altText;
    this.imageUrl = galleryImage.imageUrl;
    this.thumbnailUrl = galleryImage.thumbnailUrl;
    this.order = galleryImage.order;
    this.isActive = galleryImage.isActive;
    this.createdAt = galleryImage.createdAt;
    this.updatedAt = galleryImage.updatedAt;
  }

  static fromEntity(galleryImage: GalleryImage): GalleryImageResponseDto {
    return new GalleryImageResponseDto(galleryImage);
  }

  static fromEntities(galleryImages: GalleryImage[]): GalleryImageResponseDto[] {
    return galleryImages.map((gi) => GalleryImageResponseDto.fromEntity(gi));
  }
}
