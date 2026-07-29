import {
  Controller,
  Get,
  Post,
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
import { AdminUsersService } from '../../modules/admin-users/admin-users.service';
import {
  CreateAdminUserDto,
  UpdateAdminUserDto,
  UpdateProfileDto,
  AdminUserResponseDto,
  AdminUserListResponseDto,
  AdminUserQueryDto,
} from '../../modules/admin-users/dto';
import { AdminAuthGuard, AdminRolesGuard } from '../guards';
import { AdminAuditInterceptor } from '../interceptors';
import { AdminRoles } from '../decorators';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RoleName } from '../../common/constants/roles.constant';
import { AuthenticatedUser } from '../../common/types/request.types';

/**
 * Admin Users Controller
 * 
 * Provides admin-only operations for managing admin users.
 * All routes are under /api/admin/users and require ADMIN or SUPER_ADMIN role.
 * 
 * Security (D5.1):
 * - Rate limited: 30 req/min/IP
 * - Audit logged: All actions captured
 * - Role protected: ADMIN/SUPER_ADMIN only
 * 
 * Profile management is accessible to any admin (ADMIN/SUPER_ADMIN).
 * User management (create, update, delete) is restricted to SUPER_ADMIN only.
 * 
 * This controller orchestrates calls to the existing AdminUsersService
 * without duplicating business logic.
 */
@Controller('admin/users')
@UseGuards(AdminAuthGuard, AdminRolesGuard)
@UseInterceptors(AdminAuditInterceptor)
@Throttle({ default: { limit: 30, ttl: 60000 } })
export class AdminUsersController {
  constructor(private readonly adminUsersService: AdminUsersService) {}

  // =========================================
  // Profile endpoints (any ADMIN/SUPER_ADMIN)
  // =========================================

  /**
   * GET /api/admin/users/profile
   * Get current user's profile
   */
  @Get('profile')
  async getProfile(
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<AdminUserResponseDto> {
    return this.adminUsersService.getProfile(user.id);
  }

  /**
   * PATCH /api/admin/users/profile
   * Update current user's profile
   */
  @Patch('profile')
  async updateProfile(
    @CurrentUser() user: AuthenticatedUser,
    @Body() updateDto: UpdateProfileDto,
  ): Promise<AdminUserResponseDto> {
    return this.adminUsersService.updateProfile(user.id, updateDto);
  }

  // =========================================
  // User management endpoints (SUPER_ADMIN only)
  // =========================================

  /**
   * GET /api/admin/users
   * List all admin users with pagination
   */
  @AdminRoles(RoleName.SUPER_ADMIN)
  @Get()
  async findAll(@Query() query: AdminUserQueryDto): Promise<AdminUserListResponseDto> {
    return this.adminUsersService.findAll(query);
  }

  /**
   * GET /api/admin/users/:id
   * Get single admin user by ID
   */
  @AdminRoles(RoleName.SUPER_ADMIN)
  @Get(':id')
  async findOne(@Param('id', ParseUUIDPipe) id: string): Promise<AdminUserResponseDto> {
    return this.adminUsersService.findOne(id);
  }

  /**
   * POST /api/admin/users
   * Create new admin user
   */
  @AdminRoles(RoleName.SUPER_ADMIN)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateAdminUserDto): Promise<AdminUserResponseDto> {
    return this.adminUsersService.create(createDto);
  }

  /**
   * PATCH /api/admin/users/:id
   * Update admin user
   */
  @AdminRoles(RoleName.SUPER_ADMIN)
  @Patch(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateDto: UpdateAdminUserDto,
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<AdminUserResponseDto> {
    return this.adminUsersService.update(id, updateDto, user.id);
  }

  /**
   * DELETE /api/admin/users/:id
   * Delete admin user
   */
  @AdminRoles(RoleName.SUPER_ADMIN)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<void> {
    return this.adminUsersService.delete(id, user.id);
  }

  /**
   * PATCH /api/admin/users/:id/activate
   * Activate admin user
   */
  @AdminRoles(RoleName.SUPER_ADMIN)
  @Patch(':id/activate')
  async activate(@Param('id', ParseUUIDPipe) id: string): Promise<AdminUserResponseDto> {
    return this.adminUsersService.activate(id);
  }

  /**
   * PATCH /api/admin/users/:id/deactivate
   * Deactivate admin user
   */
  @AdminRoles(RoleName.SUPER_ADMIN)
  @Patch(':id/deactivate')
  async deactivate(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<AdminUserResponseDto> {
    return this.adminUsersService.deactivate(id, user.id);
  }
}
