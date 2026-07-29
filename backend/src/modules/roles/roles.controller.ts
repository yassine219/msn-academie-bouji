import { Controller, Get, Param, ParseUUIDPipe } from '@nestjs/common';
import { RolesService } from './roles.service';
import { RoleResponseDto } from './dto';
import { Roles } from '../../common/decorators/roles.decorator';
import { RoleName } from '../../common/constants/roles.constant';

@Controller('admin/roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  /**
   * GET /api/admin/roles
   * List all roles (SUPER_ADMIN only)
   */
  @Get()
  @Roles(RoleName.SUPER_ADMIN)
  async findAll(): Promise<RoleResponseDto[]> {
    return this.rolesService.findAll();
  }

  /**
   * GET /api/admin/roles/:id
   * Get single role by ID (SUPER_ADMIN only)
   */
  @Get(':id')
  @Roles(RoleName.SUPER_ADMIN)
  async findOne(@Param('id', ParseUUIDPipe) id: string): Promise<RoleResponseDto> {
    return this.rolesService.findOne(id);
  }
}
