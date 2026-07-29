import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { GalleryImageService } from './gallery-image.service';
import {
  CreateGalleryImageDto,
  UpdateGalleryImageDto,
  GalleryImageResponseDto,
  GalleryImagePublicResponseDto,
  GalleryImageQueryDto,
  ReorderGalleryImageDto,
} from './dto';
import { Public, Roles } from '../../common/decorators';
import { RoleName } from '../../common/constants/roles.constant';

@Controller('gallery-images')
export class GalleryImageController {
  constructor(private readonly galleryImageService: GalleryImageService) {}

  // ============================================
  // PUBLIC ENDPOINTS
  // ============================================

  /**
   * GET /api/gallery-images/public
   * Get all active gallery images (sorted by displayOrder)
   * Rate limit: 30 requests per minute
   */
  @Public()
  @Throttle({ default: { limit: 30, ttl: 60000 } })
  @Get('public')
  async getActiveImages(
    @Query() query: GalleryImageQueryDto,
  ): Promise<{ data: GalleryImagePublicResponseDto[]; total: number }> {
    const [data, total] = await Promise.all([
      this.galleryImageService.getActiveImages(query),
      this.galleryImageService.getActiveCount(),
    ]);

    return { data, total };
  }

  // ============================================
  // ADMIN ENDPOINTS (ADMIN+)
  // ============================================

  /**
   * POST /api/gallery-images
   * Create a new gallery image
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() dto: CreateGalleryImageDto,
  ): Promise<GalleryImageResponseDto> {
    return this.galleryImageService.create(dto);
  }

  /**
   * GET /api/gallery-images
   * Get all gallery images (admin view - includes unpublished)
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Get()
  async findAll(): Promise<GalleryImageResponseDto[]> {
    return this.galleryImageService.findAll();
  }

  /**
   * GET /api/gallery-images/:id
   * Get a single gallery image by ID
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Get(':id')
  async findOne(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<GalleryImageResponseDto> {
    return this.galleryImageService.findOne(id);
  }

  /**
   * PUT /api/gallery-images/:id
   * Update a gallery image
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Put(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateGalleryImageDto,
  ): Promise<GalleryImageResponseDto> {
    return this.galleryImageService.update(id, dto);
  }

  /**
   * DELETE /api/gallery-images/:id
   * Delete a gallery image
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.galleryImageService.delete(id);
  }

  /**
   * PATCH /api/gallery-images/:id/toggle-active
   * Toggle the active status of a gallery image
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Patch(':id/toggle-active')
  async toggleActive(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<GalleryImageResponseDto> {
    return this.galleryImageService.toggleActive(id);
  }

  /**
   * POST /api/gallery-images/reorder
   * Reorder multiple gallery images (atomic transaction)
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Post('reorder')
  @HttpCode(HttpStatus.OK)
  async reorderImages(
    @Body() orders: ReorderGalleryImageDto[],
  ): Promise<GalleryImageResponseDto[]> {
    return this.galleryImageService.reorderImages(orders);
  }
}
