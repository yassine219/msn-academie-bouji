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
} from '@nestjs/common';
import { AdminUsersService } from './admin-users.service';
import {
  CreateAdminUserDto,
  UpdateAdminUserDto,
  UpdateProfileDto,
  AdminUserResponseDto,
  AdminUserListResponseDto,
  AdminUserQueryDto,
} from './dto';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RoleName } from '../../common/constants/roles.constant';
import { AuthenticatedUser } from '../../common/types/request.types';

@Controller('admin')
export class AdminUsersController {
  constructor(private readonly adminUsersService: AdminUsersService) {}

  // =========================================
  // Profile endpoints (any authenticated admin)
  // =========================================

  /**
   * GET /api/admin/profile
   * Get current user's profile
   */
  @Get('profile')
  async getProfile(
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<AdminUserResponseDto> {
    return this.adminUsersService.getProfile(user.id);
  }

  /**
   * PATCH /api/admin/profile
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
  @Get('users')
  @Roles(RoleName.SUPER_ADMIN)
  async findAll(@Query() query: AdminUserQueryDto): Promise<AdminUserListResponseDto> {
    return this.adminUsersService.findAll(query);
  }

  /**
   * GET /api/admin/users/:id
   * Get single admin user by ID
   */
  @Get('users/:id')
  @Roles(RoleName.SUPER_ADMIN)
  async findOne(@Param('id', ParseUUIDPipe) id: string): Promise<AdminUserResponseDto> {
    return this.adminUsersService.findOne(id);
  }

  /**
   * POST /api/admin/users
   * Create new admin user
   */
  @Post('users')
  @Roles(RoleName.SUPER_ADMIN)
  async create(@Body() createDto: CreateAdminUserDto): Promise<AdminUserResponseDto> {
    return this.adminUsersService.create(createDto);
  }

  /**
   * PATCH /api/admin/users/:id
   * Update admin user
   */
  @Patch('users/:id')
  @Roles(RoleName.SUPER_ADMIN)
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
  @Delete('users/:id')
  @Roles(RoleName.SUPER_ADMIN)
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
  @Patch('users/:id/activate')
  @Roles(RoleName.SUPER_ADMIN)
  async activate(@Param('id', ParseUUIDPipe) id: string): Promise<AdminUserResponseDto> {
    return this.adminUsersService.activate(id);
  }

  /**
   * PATCH /api/admin/users/:id/deactivate
   * Deactivate admin user
   */
  @Patch('users/:id/deactivate')
  @Roles(RoleName.SUPER_ADMIN)
  async deactivate(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<AdminUserResponseDto> {
    return this.adminUsersService.deactivate(id, user.id);
  }
}
