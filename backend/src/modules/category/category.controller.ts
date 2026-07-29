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
import { CategoryService } from './category.service';
import {
  CreateCategoryDto,
  UpdateCategoryDto,
  CategoryResponseDto,
  CategoryPublicResponseDto,
  CategoryQueryDto,
} from './dto';
import { Public, Roles } from '../../common/decorators';
import { RoleName } from '../../common/constants/roles.constant';

@Controller('categories')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  // ============================================
  // PUBLIC ENDPOINTS (Rate limit: 30 req/min)
  // ============================================

  /**
   * GET /api/categories/public
   * Public endpoint - returns active categories for frontend display
   */
  @Public()
  @Throttle({ default: { limit: 30, ttl: 60000 } })
  @Get('public')
  async getPublicCategories(): Promise<CategoryPublicResponseDto[]> {
    return this.categoryService.findAllPublic();
  }

  /**
   * GET /api/categories/public/:slug
   * Public endpoint - returns a single active category by slug
   */
  @Public()
  @Throttle({ default: { limit: 30, ttl: 60000 } })
  @Get('public/:slug')
  async getPublicCategoryBySlug(
    @Param('slug') slug: string,
  ): Promise<CategoryPublicResponseDto> {
    return this.categoryService.findBySlugPublic(slug);
  }

  // ============================================
  // ADMIN ENDPOINTS (ADMIN+)
  // ============================================

  /**
   * GET /api/categories
   * Admin endpoint - returns all categories with optional filtering
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Get()
  async findAll(@Query() query: CategoryQueryDto): Promise<CategoryResponseDto[]> {
    return this.categoryService.findAll(query);
  }

  /**
   * GET /api/categories/slug/:slug
   * Admin endpoint - returns a single category by slug
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Get('slug/:slug')
  async findBySlug(@Param('slug') slug: string): Promise<CategoryResponseDto> {
    return this.categoryService.findBySlug(slug);
  }

  /**
   * GET /api/categories/check-slug/:slug
   * Admin endpoint - check if slug is available
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Get('check-slug/:slug')
  async checkSlugAvailability(
    @Param('slug') slug: string,
    @Query('excludeId') excludeId?: string,
  ): Promise<{ available: boolean }> {
    const available = await this.categoryService.isSlugAvailable(slug, excludeId);
    return { available };
  }

  /**
   * GET /api/categories/:id
   * Admin endpoint - returns a single category by ID
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Get(':id')
  async findOne(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<CategoryResponseDto> {
    return this.categoryService.findOne(id);
  }

  /**
   * POST /api/categories
   * Admin endpoint - creates a new category
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateCategoryDto): Promise<CategoryResponseDto> {
    return this.categoryService.create(dto);
  }

  /**
   * PUT /api/categories/:id
   * Admin endpoint - updates a category
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Put(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateCategoryDto,
  ): Promise<CategoryResponseDto> {
    return this.categoryService.update(id, dto);
  }

  /**
   * PATCH /api/categories/:id/toggle
   * Admin endpoint - toggles active status
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Patch(':id/toggle')
  async toggleActive(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<CategoryResponseDto> {
    return this.categoryService.toggleActive(id);
  }

  /**
   * POST /api/categories/reorder
   * Admin endpoint - reorders categories
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Post('reorder')
  @HttpCode(HttpStatus.OK)
  async reorder(
    @Body() items: Array<{ id: string; order: number }>,
  ): Promise<CategoryResponseDto[]> {
    return this.categoryService.reorder(items);
  }

  /**
   * DELETE /api/categories/:id
   * Admin endpoint - deletes a category
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.categoryService.remove(id);
  }
}
