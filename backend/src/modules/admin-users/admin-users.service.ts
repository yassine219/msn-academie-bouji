import {
  Injectable,
  NotFoundException,
  ConflictException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { hashPassword } from '../../shared/utils/hash.util';
import {
  CreateAdminUserDto,
  UpdateAdminUserDto,
  UpdateProfileDto,
  AdminUserResponseDto,
  AdminUserListResponseDto,
  AdminUserQueryDto,
} from './dto';
import { MESSAGES } from '../../common/constants/messages.constant';
import { RoleName } from '../../common/constants/roles.constant';
import {
  calculatePaginationMeta,
  getPrismaSkip,
} from '../../common/types/pagination.types';

@Injectable()
export class AdminUsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Create a new admin user
   */
  async create(createDto: CreateAdminUserDto): Promise<AdminUserResponseDto> {
    // Check if email already exists
    const existingUser = await this.prisma.adminUser.findUnique({
      where: { email: createDto.email.toLowerCase() },
    });

    if (existingUser) {
      throw new ConflictException('An admin with this email already exists');
    }

    // Verify role exists
    const role = await this.prisma.role.findUnique({
      where: { id: createDto.roleId },
    });

    if (!role) {
      throw new BadRequestException('Invalid role ID');
    }

    // Hash password
    const saltRounds = this.configService.get<number>('bcrypt.saltRounds', 12);
    const passwordHash = await hashPassword(createDto.password, saltRounds);

    // Create user
    const user = await this.prisma.adminUser.create({
      data: {
        email: createDto.email.toLowerCase(),
        passwordHash,
        firstName: createDto.firstName,
        lastName: createDto.lastName,
        roleId: createDto.roleId,
      },
      include: { role: true },
    });

    return this.mapToResponseDto(user);
  }

  /**
   * Get all admin users with pagination and filtering
   */
  async findAll(query: AdminUserQueryDto): Promise<AdminUserListResponseDto> {
    const { page = 1, limit = 10, search, isActive, roleId, sortBy = 'createdAt', sortOrder = 'desc' } = query;

    // Build where clause
    const where: any = {};

    if (search) {
      where.OR = [
        { email: { contains: search, mode: 'insensitive' } },
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (isActive !== undefined) {
      where.isActive = isActive;
    }

    if (roleId) {
      where.roleId = roleId;
    }

    // Get total count
    const total = await this.prisma.adminUser.count({ where });

    // Get paginated results
    const users = await this.prisma.adminUser.findMany({
      where,
      include: { role: true },
      orderBy: { [sortBy]: sortOrder },
      skip: getPrismaSkip(page, limit),
      take: limit,
    });

    const data = users.map((user) => this.mapToResponseDto(user));
    const meta = calculatePaginationMeta(total, page, limit);

    return new AdminUserListResponseDto(data, meta);
  }

  /**
   * Get single admin user by ID
   */
  async findOne(id: string): Promise<AdminUserResponseDto> {
    const user = await this.prisma.adminUser.findUnique({
      where: { id },
      include: { role: true },
    });

    if (!user) {
      throw new NotFoundException(MESSAGES.RESOURCE.NOT_FOUND);
    }

    return this.mapToResponseDto(user);
  }

  /**
   * Update admin user
   */
  async update(
    id: string,
    updateDto: UpdateAdminUserDto,
    currentUserId: string,
  ): Promise<AdminUserResponseDto> {
    // Check user exists
    const existingUser = await this.prisma.adminUser.findUnique({
      where: { id },
      include: { role: true },
    });

    if (!existingUser) {
      throw new NotFoundException(MESSAGES.RESOURCE.NOT_FOUND);
    }

    // Prevent self role modification
    if (id === currentUserId && updateDto.roleId && updateDto.roleId !== existingUser.roleId) {
      throw new ForbiddenException(MESSAGES.BUSINESS.CANNOT_MODIFY_OWN_ROLE);
    }

    // Check email uniqueness if being updated
    if (updateDto.email && updateDto.email.toLowerCase() !== existingUser.email) {
      const emailExists = await this.prisma.adminUser.findUnique({
        where: { email: updateDto.email.toLowerCase() },
      });

      if (emailExists) {
        throw new ConflictException('An admin with this email already exists');
      }
    }

    // Verify role exists if being updated
    if (updateDto.roleId) {
      const role = await this.prisma.role.findUnique({
        where: { id: updateDto.roleId },
      });

      if (!role) {
        throw new BadRequestException('Invalid role ID');
      }
    }

    // Update user
    const user = await this.prisma.adminUser.update({
      where: { id },
      data: {
        ...(updateDto.email && { email: updateDto.email.toLowerCase() }),
        ...(updateDto.firstName && { firstName: updateDto.firstName }),
        ...(updateDto.lastName && { lastName: updateDto.lastName }),
        ...(updateDto.roleId && { roleId: updateDto.roleId }),
        ...(updateDto.isActive !== undefined && { isActive: updateDto.isActive }),
      },
      include: { role: true },
    });

    return this.mapToResponseDto(user);
  }

  /**
   * Delete admin user
   */
  async delete(id: string, currentUserId: string): Promise<void> {
    // Check user exists
    const user = await this.prisma.adminUser.findUnique({
      where: { id },
      include: { role: true },
    });

    if (!user) {
      throw new NotFoundException(MESSAGES.RESOURCE.NOT_FOUND);
    }

    // Prevent self deletion
    if (id === currentUserId) {
      throw new ForbiddenException(MESSAGES.BUSINESS.CANNOT_DELETE_SELF);
    }

    // Prevent deleting last SUPER_ADMIN
    if (user.role.name === RoleName.SUPER_ADMIN) {
      const superAdminCount = await this.prisma.adminUser.count({
        where: {
          role: { name: RoleName.SUPER_ADMIN },
          isActive: true,
        },
      });

      if (superAdminCount <= 1) {
        throw new ForbiddenException(MESSAGES.BUSINESS.CANNOT_DELETE_LAST_SUPER_ADMIN);
      }
    }

    await this.prisma.adminUser.delete({ where: { id } });
  }

  /**
   * Get current user's profile
   */
  async getProfile(userId: string): Promise<AdminUserResponseDto> {
    return this.findOne(userId);
  }

  /**
   * Update current user's profile
   */
  async updateProfile(
    userId: string,
    updateDto: UpdateProfileDto,
  ): Promise<AdminUserResponseDto> {
    const user = await this.prisma.adminUser.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException(MESSAGES.RESOURCE.NOT_FOUND);
    }

    const updatedUser = await this.prisma.adminUser.update({
      where: { id: userId },
      data: {
        ...(updateDto.firstName && { firstName: updateDto.firstName }),
        ...(updateDto.lastName && { lastName: updateDto.lastName }),
      },
      include: { role: true },
    });

    return this.mapToResponseDto(updatedUser);
  }

  /**
   * Activate admin user
   */
  async activate(id: string): Promise<AdminUserResponseDto> {
    const user = await this.prisma.adminUser.findUnique({ where: { id } });

    if (!user) {
      throw new NotFoundException(MESSAGES.RESOURCE.NOT_FOUND);
    }

    const updatedUser = await this.prisma.adminUser.update({
      where: { id },
      data: { isActive: true },
      include: { role: true },
    });

    return this.mapToResponseDto(updatedUser);
  }

  /**
   * Deactivate admin user
   */
  async deactivate(id: string, currentUserId: string): Promise<AdminUserResponseDto> {
    const user = await this.prisma.adminUser.findUnique({
      where: { id },
      include: { role: true },
    });

    if (!user) {
      throw new NotFoundException(MESSAGES.RESOURCE.NOT_FOUND);
    }

    // Prevent self deactivation
    if (id === currentUserId) {
      throw new ForbiddenException('Cannot deactivate your own account');
    }

    // Prevent deactivating last SUPER_ADMIN
    if (user.role.name === RoleName.SUPER_ADMIN) {
      const activeSuperAdminCount = await this.prisma.adminUser.count({
        where: {
          role: { name: RoleName.SUPER_ADMIN },
          isActive: true,
        },
      });

      if (activeSuperAdminCount <= 1) {
        throw new ForbiddenException(MESSAGES.BUSINESS.CANNOT_DELETE_LAST_SUPER_ADMIN);
      }
    }

    const updatedUser = await this.prisma.adminUser.update({
      where: { id },
      data: { isActive: false },
      include: { role: true },
    });

    return this.mapToResponseDto(updatedUser);
  }

  /**
   * Map Prisma user to response DTO
   */
  private mapToResponseDto(user: any): AdminUserResponseDto {
    return new AdminUserResponseDto({
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: {
        id: user.role.id,
        name: user.role.name,
      },
      isActive: user.isActive,
      lastLoginAt: user.lastLoginAt,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  }
}
