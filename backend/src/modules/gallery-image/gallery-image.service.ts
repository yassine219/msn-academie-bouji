import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import {
  CreateGalleryImageDto,
  UpdateGalleryImageDto,
  GalleryImageResponseDto,
  GalleryImagePublicResponseDto,
  GalleryImageQueryDto,
  ReorderGalleryImageDto,
} from './dto';

@Injectable()
export class GalleryImageService {
  constructor(private readonly prisma: PrismaService) {}

  // ============================================
  // ADMIN METHODS
  // ============================================

  /**
   * Create a new gallery image
   */
  async create(dto: CreateGalleryImageDto): Promise<GalleryImageResponseDto> {
    // Get next order if not provided
    const order = dto.order ?? await this.getNextOrder();

    const galleryImage = await this.prisma.galleryImage.create({
      data: {
        title: dto.title,
        altText: dto.altText,
        imageUrl: dto.imageUrl,
        thumbnailUrl: dto.thumbnailUrl,
        order,
      },
    });

    return GalleryImageResponseDto.fromEntity(galleryImage);
  }

  /**
   * Get all gallery images (admin view - includes unpublished)
   */
  async findAll(): Promise<GalleryImageResponseDto[]> {
    const galleryImages = await this.prisma.galleryImage.findMany({
      orderBy: { order: 'asc' },
    });

    return GalleryImageResponseDto.fromEntities(galleryImages);
  }

  /**
   * Get a single gallery image by ID
   */
  async findOne(id: string): Promise<GalleryImageResponseDto> {
    const galleryImage = await this.prisma.galleryImage.findUnique({
      where: { id },
    });

    if (!galleryImage) {
      throw new NotFoundException(`Gallery image with ID '${id}' not found`);
    }

    return GalleryImageResponseDto.fromEntity(galleryImage);
  }

  /**
   * Update a gallery image
   */
  async update(id: string, dto: UpdateGalleryImageDto): Promise<GalleryImageResponseDto> {
    // Validate existence
    await this.findOne(id);

    const galleryImage = await this.prisma.galleryImage.update({
      where: { id },
      data: {
        title: dto.title,
        altText: dto.altText,
        imageUrl: dto.imageUrl,
        thumbnailUrl: dto.thumbnailUrl,
        order: dto.order,
        isActive: dto.isActive,
      },
    });

    return GalleryImageResponseDto.fromEntity(galleryImage);
  }

  /**
   * Delete a gallery image
   */
  async delete(id: string): Promise<void> {
    // Validate existence
    await this.findOne(id);

    await this.prisma.galleryImage.delete({
      where: { id },
    });
  }

  /**
   * Toggle active status
   */
  async toggleActive(id: string): Promise<GalleryImageResponseDto> {
    const existing = await this.prisma.galleryImage.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Gallery image with ID '${id}' not found`);
    }

    const galleryImage = await this.prisma.galleryImage.update({
      where: { id },
      data: { isActive: !existing.isActive },
    });

    return GalleryImageResponseDto.fromEntity(galleryImage);
  }

  /**
   * Reorder gallery images (atomic transaction)
   */
  async reorderImages(orders: ReorderGalleryImageDto[]): Promise<GalleryImageResponseDto[]> {
    // Validate all images exist
    const ids = orders.map((o) => o.id);
    const existingImages = await this.prisma.galleryImage.findMany({
      where: { id: { in: ids } },
    });

    if (existingImages.length !== ids.length) {
      const foundIds = existingImages.map((gi) => gi.id);
      const missingIds = ids.filter((id) => !foundIds.includes(id));
      throw new NotFoundException(`Gallery images not found: ${missingIds.join(', ')}`);
    }

    // Perform atomic reorder
    await this.prisma.$transaction(
      orders.map((item) =>
        this.prisma.galleryImage.update({
          where: { id: item.id },
          data: { order: item.order },
        }),
      ),
    );

    // Return updated images
    const updatedImages = await this.prisma.galleryImage.findMany({
      where: { id: { in: ids } },
      orderBy: { order: 'asc' },
    });

    return GalleryImageResponseDto.fromEntities(updatedImages);
  }

  // ============================================
  // PUBLIC METHODS
  // ============================================

  /**
   * Get active gallery images (public view)
   */
  async getActiveImages(query: GalleryImageQueryDto): Promise<GalleryImagePublicResponseDto[]> {
    const galleryImages = await this.prisma.galleryImage.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
      take: query.limit,
      skip: query.offset,
    });

    return GalleryImagePublicResponseDto.fromEntities(galleryImages);
  }

  /**
   * Get total count of active images
   */
  async getActiveCount(): Promise<number> {
    return this.prisma.galleryImage.count({
      where: { isActive: true },
    });
  }

  // ============================================
  // HELPER METHODS
  // ============================================

  /**
   * Get next available order value
   */
  private async getNextOrder(): Promise<number> {
    const maxOrder = await this.prisma.galleryImage.aggregate({
      _max: { order: true },
    });

    return (maxOrder._max?.order ?? -1) + 1;
  }
}
