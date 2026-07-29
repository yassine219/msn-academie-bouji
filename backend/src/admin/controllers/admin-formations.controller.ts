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
import { FormationService } from '../../modules/formation/formation.service';
import {
  CreateFormationDto,
  UpdateFormationDto,
  FormationResponseDto,
  FormationQueryDto,
} from '../../modules/formation/dto';
import { AdminAuthGuard, AdminRolesGuard } from '../guards';
import { AdminAuditInterceptor } from '../interceptors';
import { AdminRoles } from '../decorators';
import { RoleName } from '../../common/constants/roles.constant';

/**
 * Admin Formations Controller
 * 
 * Provides admin-only CRUD operations for formations.
 * All routes are under /api/admin/formations and require ADMIN or SUPER_ADMIN role.
 * 
 * Security (D5.1):
 * - Rate limited: 30 req/min/IP
 * - Audit logged: All actions captured
 * - Role protected: ADMIN/SUPER_ADMIN only
 * 
 * This controller orchestrates calls to the existing FormationService
 * without duplicating business logic.
 */
@Controller('admin/formations')
@UseGuards(AdminAuthGuard, AdminRolesGuard)
@UseInterceptors(AdminAuditInterceptor)
@Throttle({ default: { limit: 30, ttl: 60000 } })
export class AdminFormationsController {
  constructor(private readonly formationService: FormationService) {}

  /**
   * GET /api/admin/formations
   * Returns all formations with optional filtering
   */
  @Get()
  async findAll(@Query() query: FormationQueryDto): Promise<FormationResponseDto[]> {
    return this.formationService.findAll(query);
  }

  /**
   * GET /api/admin/formations/check-slug/:slug
   * Check if a slug is available
   */
  @Get('check-slug/:slug')
  async checkSlugAvailability(
    @Param('slug') slug: string,
    @Query('excludeId') excludeId?: string,
  ): Promise<{ available: boolean }> {
    const available = await this.formationService.isSlugAvailable(slug, excludeId);
    return { available };
  }

  /**
   * GET /api/admin/formations/slug/:slug
   * Returns a single formation by slug
   */
  @Get('slug/:slug')
  async findBySlug(@Param('slug') slug: string): Promise<FormationResponseDto> {
    return this.formationService.findBySlug(slug);
  }

  /**
   * GET /api/admin/formations/:id
   * Returns a single formation by ID
   */
  @Get(':id')
  async findOne(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<FormationResponseDto> {
    return this.formationService.findOne(id);
  }

  /**
   * POST /api/admin/formations
   * Creates a new formation
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateFormationDto): Promise<FormationResponseDto> {
    return this.formationService.create(dto);
  }

  /**
   * PUT /api/admin/formations/:id
   * Updates a formation
   */
  @Put(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateFormationDto,
  ): Promise<FormationResponseDto> {
    return this.formationService.update(id, dto);
  }

  /**
   * PATCH /api/admin/formations/:id/publish
   * Publishes a formation
   */
  @AdminRoles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Patch(':id/publish')
  async publish(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<FormationResponseDto> {
    return this.formationService.publish(id);
  }

  /**
   * PATCH /api/admin/formations/:id/archive
   * Archives a formation
   */
  @AdminRoles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Patch(':id/archive')
  async archive(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<FormationResponseDto> {
    return this.formationService.archive(id);
  }

  /**
   * PATCH /api/admin/formations/:id/draft
   * Sets formation to draft
   */
  @AdminRoles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Patch(':id/draft')
  async setDraft(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<FormationResponseDto> {
    return this.formationService.setDraft(id);
  }

  /**
   * POST /api/admin/formations/reorder
   * Reorders formations
   */
  @AdminRoles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Post('reorder')
  @HttpCode(HttpStatus.OK)
  async reorder(
    @Body() items: Array<{ id: string; order: number }>,
  ): Promise<FormationResponseDto[]> {
    return this.formationService.reorder(items);
  }

  /**
   * DELETE /api/admin/formations/:id
   * Deletes a formation (SUPER_ADMIN only)
   */
  @AdminRoles(RoleName.SUPER_ADMIN)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.formationService.remove(id);
  }
}
