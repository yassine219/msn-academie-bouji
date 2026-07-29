import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { GalleryImageService } from '../../modules/gallery-image/gallery-image.service';
import {
  CreateGalleryImageDto,
  UpdateGalleryImageDto,
  GalleryImageResponseDto,
  ReorderGalleryImageDto,
} from '../../modules/gallery-image/dto';
import { AdminAuthGuard, AdminRolesGuard } from '../guards';
import { AdminAuditInterceptor } from '../interceptors';
import { AdminRoles } from '../decorators';
import { RoleName } from '../../common/constants/roles.constant';

/**
 * Admin Gallery Controller
 * 
 * Provides admin-only CRUD operations for gallery images.
 * All routes are under /api/admin/gallery and require ADMIN or SUPER_ADMIN role.
 * 
 * Security (D5.1):
 * - Rate limited: 30 req/min/IP
 * - Audit logged: All actions captured
 * - Role protected: ADMIN/SUPER_ADMIN only
 * 
 * This controller orchestrates calls to the existing GalleryImageService
 * without duplicating business logic.
 */
@Controller('admin/gallery')
@UseGuards(AdminAuthGuard, AdminRolesGuard)
@UseInterceptors(AdminAuditInterceptor)
@Throttle({ default: { limit: 30, ttl: 60000 } })
export class AdminGalleryController {
  constructor(private readonly galleryImageService: GalleryImageService) {}

  /**
   * GET /api/admin/gallery
   * Returns all gallery images (including inactive)
   */
  @Get()
  async findAll(): Promise<GalleryImageResponseDto[]> {
    return this.galleryImageService.findAll();
  }

  /**
   * GET /api/admin/gallery/:id
   * Returns a single gallery image by ID
   */
  @Get(':id')
  async findOne(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<GalleryImageResponseDto> {
    return this.galleryImageService.findOne(id);
  }

  /**
   * POST /api/admin/gallery
   * Creates a new gallery image
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() dto: CreateGalleryImageDto,
  ): Promise<GalleryImageResponseDto> {
    return this.galleryImageService.create(dto);
  }

  /**
   * PUT /api/admin/gallery/:id
   * Updates a gallery image
   */
  @Put(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateGalleryImageDto,
  ): Promise<GalleryImageResponseDto> {
    return this.galleryImageService.update(id, dto);
  }

  /**
   * PATCH /api/admin/gallery/:id/toggle-active
   * Toggles active status
   */
  @AdminRoles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Patch(':id/toggle-active')
  async toggleActive(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<GalleryImageResponseDto> {
    return this.galleryImageService.toggleActive(id);
  }

  /**
   * POST /api/admin/gallery/reorder
   * Reorders gallery images
   */
  @AdminRoles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Post('reorder')
  @HttpCode(HttpStatus.OK)
  async reorderImages(
    @Body() orders: ReorderGalleryImageDto[],
  ): Promise<GalleryImageResponseDto[]> {
    return this.galleryImageService.reorderImages(orders);
  }

  /**
   * DELETE /api/admin/gallery/:id
   * Deletes a gallery image (SUPER_ADMIN only)
   */
  @AdminRoles(RoleName.SUPER_ADMIN)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.galleryImageService.delete(id);
  }
}
