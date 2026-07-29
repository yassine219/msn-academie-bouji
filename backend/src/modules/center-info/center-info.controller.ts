import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { CenterInfoService } from './center-info.service';
import {
  CreateCenterInfoDto,
  UpdateCenterInfoDto,
  CenterInfoResponseDto,
  CenterInfoPublicResponseDto,
} from './dto';
import { Public, Roles } from '../../common/decorators';
import { RoleName } from '../../common/constants/roles.constant';

@Controller('center-info')
export class CenterInfoController {
  constructor(private readonly centerInfoService: CenterInfoService) {}

  // ============================================
  // PUBLIC ENDPOINTS (Rate limit: 30 req/min)
  // ============================================

  /**
   * GET /api/center-info/public
   * Public endpoint - returns center info for frontend display
   */
  @Public()
  @Throttle({ default: { limit: 30, ttl: 60000 } })
  @Get('public')
  async getPublicInfo(): Promise<CenterInfoPublicResponseDto> {
    return this.centerInfoService.findPublic();
  }

  /**
   * GET /api/center-info/exists
   * Public endpoint - check if center info is configured
   */
  @Public()
  @Throttle({ default: { limit: 30, ttl: 60000 } })
  @Get('exists')
  async checkExists(): Promise<{ exists: boolean }> {
    const exists = await this.centerInfoService.exists();
    return { exists };
  }

  // ============================================
  // ADMIN ENDPOINTS (ADMIN+)
  // ============================================

  /**
   * GET /api/center-info
   * Admin endpoint - returns center info with full details
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Get()
  async findOne(): Promise<CenterInfoResponseDto> {
    return this.centerInfoService.findOne();
  }

  /**
   * GET /api/center-info/:id
   * Admin endpoint - returns center info by ID
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Get(':id')
  async findById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<CenterInfoResponseDto> {
    return this.centerInfoService.findById(id);
  }

  /**
   * POST /api/center-info
   * Admin endpoint - creates center info (singleton)
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateCenterInfoDto): Promise<CenterInfoResponseDto> {
    return this.centerInfoService.create(dto);
  }

  /**
   * PUT /api/center-info/:id
   * Admin endpoint - updates center info
   */
  @Roles(RoleName.ADMIN, RoleName.SUPER_ADMIN)
  @Put(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateCenterInfoDto,
  ): Promise<CenterInfoResponseDto> {
    return this.centerInfoService.update(id, dto);
  }

  /**
   * DELETE /api/center-info/:id
   * Admin endpoint - deletes center info (use with caution)
   */
  @Roles(RoleName.SUPER_ADMIN)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.centerInfoService.remove(id);
  }
}
