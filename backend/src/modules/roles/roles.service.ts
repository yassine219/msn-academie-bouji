import { Injectable, NotFoundException, OnModuleInit, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { RoleResponseDto } from './dto';
import { RoleName } from '../../common/constants/roles.constant';
import { MESSAGES } from '../../common/constants/messages.constant';

@Injectable()
export class RolesService implements OnModuleInit {
  private readonly logger = new Logger(RolesService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Seed default roles on module initialization
   */
  async onModuleInit() {
    await this.seedDefaultRoles();
  }

  /**
   * Create default roles if they don't exist
   */
  async seedDefaultRoles(): Promise<void> {
    const defaultRoles = [
      {
        name: RoleName.SUPER_ADMIN,
        description: 'Full system access, user management',
      },
      {
        name: RoleName.ADMIN,
        description: 'Content management, publish/unpublish, delete',
      },
      {
        name: RoleName.EDITOR,
        description: 'Create and edit content, no publish/delete',
      },
    ];

    for (const role of defaultRoles) {
      await this.prisma.role.upsert({
        where: { name: role.name },
        update: {},
        create: role,
      });
    }

    this.logger.log('✅ Default roles seeded successfully');
  }

  /**
   * Get all roles
   */
  async findAll(): Promise<RoleResponseDto[]> {
    const roles = await this.prisma.role.findMany({
      orderBy: { name: 'asc' },
    });

    return roles.map((role) => new RoleResponseDto(role));
  }

  /**
   * Get role by ID
   */
  async findOne(id: string): Promise<RoleResponseDto> {
    const role = await this.prisma.role.findUnique({
      where: { id },
    });

    if (!role) {
      throw new NotFoundException(MESSAGES.RESOURCE.NOT_FOUND);
    }

    return new RoleResponseDto(role);
  }

  /**
   * Get role by name
   */
  async findByName(name: RoleName): Promise<RoleResponseDto | null> {
    const role = await this.prisma.role.findUnique({
      where: { name },
    });

    return role ? new RoleResponseDto(role) : null;
  }

  /**
   * Get role ID by name (utility method)
   */
  async getRoleIdByName(name: RoleName): Promise<string | null> {
    const role = await this.prisma.role.findUnique({
      where: { name },
      select: { id: true },
    });

    return role?.id || null;
  }
}
