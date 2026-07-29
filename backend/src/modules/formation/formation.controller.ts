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
import { FormationService } from './formation.service';
import {
  CreateFormationDto,
  UpdateFormationDto,
  FormationResponseDto,
  FormationPublicResponseDto,
  FormationListItemDto,
  FormationQueryDto,
} from './dto';
import { Public, Roles } from '../../common/decorators';
import { RoleName } from '../../common/constants/roles.constant';

@Controller('formations')
export class FormationController {
  constructor(private readonly formationService: FormationService) {}

  // ============================================
  // PUBLIC ENDPOINTS (Rate limit: 30 req/min)
  // ============================================

  /**
   * GET /api/formations/public
   * Public endpoint - returns published formations for frontend listing
   */
  @Public()
  @Throttle({ default: { limit: 30, ttl: 60000 } })
  @Get('public')
  async getPublicFormations(
    @Query() query: FormationQueryDto,
  ): Promise<FormationListItemDto[]> {
    return this.formationService.findAllPublic(query);
  }

  /**
   * GET /api/formations/public/by-category/:categorySlug
   * Public endpoint - returns published formations by category slug
   * NOTE: This route must be defined BEFORE /public/:slug to avoid route conflicts
   */
  @Public()
  @Throttle({ default: { limit: 30, ttl: 60000 } })
  @Get('public/by-category/:categorySlug')
  async getPublicFormationsByCategory(
    @Param('categorySlug') categorySlug: string,
  ): Promise<FormationListItemDto[]> {
    return this.formationService.findByCategorySlugPublic(categorySlug);
  }

  /**
   * GET /api/formations/public/:slug
   * Public endpoint - returns a single published formation by slug
   */
  @Public()
  @Throttle({ default: { limit: 30, ttl: 60000 } })
  @Get('public/:slug')
  async getPublicFormationBySlug(
    @Param('slug') slug: string,
  ): Promise<FormationPublicResponseDto> {
    return this.formationService.findBySlugPublic(slug);
  }

  // ============================================
  // ADMIN ENDPOINTS (EDITOR+) - Rate limit: 100 req/min
  // ============================================

  /**
   * GET /api/formations
   * Admin endpoint - returns all formations with optional filtering
   */
  @Roles(RoleName.EDITOR, RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Throttle({ default: { limit: 100, ttl: 60000 } })
  @Get()
  async findAll(@Query() query: FormationQueryDto): Promise<FormationResponseDto[]> {
    return this.formationService.findAll(query);
  }

  /**
   * GET /api/formations/slug/:slug
   * Admin endpoint - returns a single formation by slug
   */
  @Roles(RoleName.EDITOR, RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Get('slug/:slug')
  async findBySlug(@Param('slug') slug: string): Promise<FormationResponseDto> {
    return this.formationService.findBySlug(slug);
  }

  /**
   * GET /api/formations/check-slug/:slug
   * Admin endpoint - check if slug is available
   */
  @Roles(RoleName.EDITOR, RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Get('check-slug/:slug')
  async checkSlugAvailability(
    @Param('slug') slug: string,
    @Query('excludeId') excludeId?: string,
  ): Promise<{ available: boolean }> {
    const available = await this.formationService.isSlugAvailable(slug, excludeId);
    return { available };
  }

  /**
   * GET /api/formations/:id
   * Admin endpoint - returns a single formation by ID
   */
  @Roles(RoleName.EDITOR, RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Get(':id')
  async findOne(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<FormationResponseDto> {
    return this.formationService.findOne(id);
  }

  /**
   * POST /api/formations
   * Admin endpoint - creates a new formation
   */
  @Roles(RoleName.EDITOR, RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateFormationDto): Promise<FormationResponseDto> {
    return this.formationService.create(dto);
  }

  /**
   * PUT /api/formations/:id
   * Admin endpoint - updates a formation
   */
  @Roles(RoleName.EDITOR, RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Put(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateFormationDto,
  ): Promise<FormationResponseDto> {
    return this.formationService.update(id, dto);
  }

  /**
   * PATCH /api/formations/:id/publish
   * Admin endpoint - publishes a formation
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Patch(':id/publish')
  async publish(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<FormationResponseDto> {
    return this.formationService.publish(id);
  }

  /**
   * PATCH /api/formations/:id/archive
   * Admin endpoint - archives a formation
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Patch(':id/archive')
  async archive(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<FormationResponseDto> {
    return this.formationService.archive(id);
  }

  /**
   * PATCH /api/formations/:id/draft
   * Admin endpoint - sets formation to draft
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Patch(':id/draft')
  async setDraft(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<FormationResponseDto> {
    return this.formationService.setDraft(id);
  }

  /**
   * POST /api/formations/reorder
   * Admin endpoint - reorders formations
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Post('reorder')
  @HttpCode(HttpStatus.OK)
  async reorder(
    @Body() items: Array<{ id: string; order: number }>,
  ): Promise<FormationResponseDto[]> {
    return this.formationService.reorder(items);
  }

  /**
   * DELETE /api/formations/:id
   * Admin endpoint - deletes a formation
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.formationService.remove(id);
  }
}
