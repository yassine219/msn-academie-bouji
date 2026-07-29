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
import { SocialLinkService } from './social-link.service';
import {
  CreateSocialLinkDto,
  UpdateSocialLinkDto,
  SocialLinkResponseDto,
  SocialLinkPublicResponseDto,
  SocialLinkQueryDto,
} from './dto';
import { Public, Roles } from '../../common/decorators';
import { RoleName } from '../../common/constants/roles.constant';

@Controller('social-links')
export class SocialLinkController {
  constructor(private readonly socialLinkService: SocialLinkService) {}

  // ============================================
  // PUBLIC ENDPOINTS
  // ============================================

  /**
   * GET /api/social-links/public
   * Public endpoint - returns active social links for frontend display
   */
  @Public()
  @Get('public')
  async getPublicLinks(): Promise<SocialLinkPublicResponseDto[]> {
    return this.socialLinkService.findAllPublic();
  }

  // ============================================
  // ADMIN ENDPOINTS (ADMIN+)
  // ============================================

  /**
   * GET /api/social-links
   * Admin endpoint - returns all social links with optional filtering
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Get()
  async findAll(@Query() query: SocialLinkQueryDto): Promise<SocialLinkResponseDto[]> {
    return this.socialLinkService.findAll(query);
  }

  /**
   * GET /api/social-links/:id
   * Admin endpoint - returns a single social link by ID
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Get(':id')
  async findOne(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<SocialLinkResponseDto> {
    return this.socialLinkService.findOne(id);
  }

  /**
   * POST /api/social-links
   * Admin endpoint - creates a new social link
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateSocialLinkDto): Promise<SocialLinkResponseDto> {
    return this.socialLinkService.create(dto);
  }

  /**
   * PUT /api/social-links/:id
   * Admin endpoint - updates a social link
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Put(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateSocialLinkDto,
  ): Promise<SocialLinkResponseDto> {
    return this.socialLinkService.update(id, dto);
  }

  /**
   * PATCH /api/social-links/:id/toggle
   * Admin endpoint - toggles active status of a social link
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Patch(':id/toggle')
  async toggleActive(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<SocialLinkResponseDto> {
    return this.socialLinkService.toggleActive(id);
  }

  /**
   * POST /api/social-links/reorder
   * Admin endpoint - reorders social links
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Post('reorder')
  @HttpCode(HttpStatus.OK)
  async reorder(
    @Body() items: Array<{ id: string; order: number }>,
  ): Promise<SocialLinkResponseDto[]> {
    return this.socialLinkService.reorder(items);
  }

  /**
   * DELETE /api/social-links/:id
   * Admin endpoint - deletes a social link
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.socialLinkService.remove(id);
  }
}
