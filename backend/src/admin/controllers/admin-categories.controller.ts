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
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { CategoryService } from '../../modules/category/category.service';
import {
  CreateCategoryDto,
  UpdateCategoryDto,
  CategoryResponseDto,
  CategoryQueryDto,
} from '../../modules/category/dto';
import { AdminAuthGuard, AdminRolesGuard } from '../guards';
import { AdminAuditInterceptor } from '../interceptors';
import { AdminRoles } from '../decorators';
import { RoleName } from '../../common/constants/roles.constant';

/**
 * Admin Categories Controller
 * 
 * Provides admin-only CRUD operations for categories.
 * All routes are under /api/admin/categories and require ADMIN or SUPER_ADMIN role.
 * 
 * Security (D5.1):
 * - Rate limited: 30 req/min/IP
 * - Audit logged: All actions captured
 * - Role protected: ADMIN/SUPER_ADMIN only
 * 
 * This controller orchestrates calls to the existing CategoryService
 * without duplicating business logic.
 */
@Controller('admin/categories')
@UseGuards(AdminAuthGuard, AdminRolesGuard)
@UseInterceptors(AdminAuditInterceptor)
@Throttle({ default: { limit: 30, ttl: 60000 } })
export class AdminCategoriesController {
  constructor(private readonly categoryService: CategoryService) {}

  /**
   * GET /api/admin/categories
   * Returns all categories with optional filtering
   */
  @Get()
  async findAll(@Query() query: CategoryQueryDto): Promise<CategoryResponseDto[]> {
    return this.categoryService.findAll(query);
  }

  /**
   * GET /api/admin/categories/check-slug/:slug
   * Check if a slug is available
   */
  @Get('check-slug/:slug')
  async checkSlugAvailability(
    @Param('slug') slug: string,
    @Query('excludeId') excludeId?: string,
  ): Promise<{ available: boolean }> {
    const available = await this.categoryService.isSlugAvailable(slug, excludeId);
    return { available };
  }

  /**
   * GET /api/admin/categories/slug/:slug
   * Returns a single category by slug
   */
  @Get('slug/:slug')
  async findBySlug(@Param('slug') slug: string): Promise<CategoryResponseDto> {
    return this.categoryService.findBySlug(slug);
  }

  /**
   * GET /api/admin/categories/:id
   * Returns a single category by ID
   */
  @Get(':id')
  async findOne(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<CategoryResponseDto> {
    return this.categoryService.findOne(id);
  }

  /**
   * POST /api/admin/categories
   * Creates a new category
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateCategoryDto): Promise<CategoryResponseDto> {
    return this.categoryService.create(dto);
  }

  /**
   * PUT /api/admin/categories/:id
   * Updates a category
   */
  @Put(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateCategoryDto,
  ): Promise<CategoryResponseDto> {
    return this.categoryService.update(id, dto);
  }

  /**
   * PATCH /api/admin/categories/:id/toggle
   * Toggles active status
   */
  @AdminRoles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Patch(':id/toggle')
  async toggleActive(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<CategoryResponseDto> {
    return this.categoryService.toggleActive(id);
  }

  /**
   * POST /api/admin/categories/reorder
   * Reorders categories
   */
  @AdminRoles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Post('reorder')
  @HttpCode(HttpStatus.OK)
  async reorder(
    @Body() items: Array<{ id: string; order: number }>,
  ): Promise<CategoryResponseDto[]> {
    return this.categoryService.reorder(items);
  }

  /**
   * DELETE /api/admin/categories/:id
   * Deletes a category (SUPER_ADMIN only)
   */
  @AdminRoles(RoleName.SUPER_ADMIN)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.categoryService.remove(id);
  }
}
