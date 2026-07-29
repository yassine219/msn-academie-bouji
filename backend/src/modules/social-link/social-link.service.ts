import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, SocialPlatform } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import {
  CreateSocialLinkDto,
  UpdateSocialLinkDto,
  SocialLinkResponseDto,
  SocialLinkPublicResponseDto,
  SocialLinkQueryDto,
} from './dto';

@Injectable()
export class SocialLinkService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Create a new social link (standalone - no centerInfo FK)
   */
  async create(dto: CreateSocialLinkDto): Promise<SocialLinkResponseDto> {
    const socialLink = await this.prisma.socialLink.create({
      data: {
        platform: dto.platform as SocialPlatform,
        url: dto.url,
        order: dto.order ?? 0,
        isActive: dto.isActive ?? true,
      },
    });

    return SocialLinkResponseDto.fromEntity(socialLink);
  }

  /**
   * Get all social links with optional filtering
   */
  async findAll(query?: SocialLinkQueryDto): Promise<SocialLinkResponseDto[]> {
    const where: Prisma.SocialLinkWhereInput = {};

    if (query?.isActive !== undefined) {
      where.isActive = query.isActive;
    }

    if (query?.platform) {
      where.platform = query.platform as SocialPlatform;
    }

    const socialLinks = await this.prisma.socialLink.findMany({
      where,
      orderBy: { order: 'asc' },
    });

    return SocialLinkResponseDto.fromEntities(socialLinks);
  }

  /**
   * Get all active social links for public display
   */
  async findAllPublic(): Promise<SocialLinkPublicResponseDto[]> {
    const socialLinks = await this.prisma.socialLink.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
    });

    return SocialLinkPublicResponseDto.fromEntities(socialLinks);
  }

  /**
   * Get a single social link by ID
   */
  async findOne(id: string): Promise<SocialLinkResponseDto> {
    const socialLink = await this.prisma.socialLink.findUnique({
      where: { id },
    });

    if (!socialLink) {
      throw new NotFoundException(`Social link with ID '${id}' not found`);
    }

    return SocialLinkResponseDto.fromEntity(socialLink);
  }

  /**
   * Update a social link
   */
  async update(
    id: string,
    dto: UpdateSocialLinkDto,
  ): Promise<SocialLinkResponseDto> {
    // Check if exists
    const existing = await this.prisma.socialLink.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Social link with ID '${id}' not found`);
    }

    const updateData: Prisma.SocialLinkUpdateInput = {};

    if (dto.platform !== undefined) {
      updateData.platform = dto.platform as SocialPlatform;
    }
    if (dto.url !== undefined) {
      updateData.url = dto.url;
    }
    if (dto.order !== undefined) {
      updateData.order = dto.order;
    }
    if (dto.isActive !== undefined) {
      updateData.isActive = dto.isActive;
    }

    const socialLink = await this.prisma.socialLink.update({
      where: { id },
      data: updateData,
    });

    return SocialLinkResponseDto.fromEntity(socialLink);
  }

  /**
   * Delete a social link
   */
  async remove(id: string): Promise<void> {
    const existing = await this.prisma.socialLink.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Social link with ID '${id}' not found`);
    }

    await this.prisma.socialLink.delete({
      where: { id },
    });
  }

  /**
   * Reorder social links
   * Accepts an array of { id, order } objects
   */
  async reorder(
    items: Array<{ id: string; order: number }>,
  ): Promise<SocialLinkResponseDto[]> {
    // Validate all IDs exist
    const ids = items.map((item) => item.id);
    const existingLinks = await this.prisma.socialLink.findMany({
      where: { id: { in: ids } },
    });

    if (existingLinks.length !== ids.length) {
      const foundIds = existingLinks.map((link) => link.id);
      const missingIds = ids.filter((id) => !foundIds.includes(id));
      throw new NotFoundException(
        `Social links not found: ${missingIds.join(', ')}`,
      );
    }

    // Update all in a transaction
    await this.prisma.$transaction(
      items.map((item) =>
        this.prisma.socialLink.update({
          where: { id: item.id },
          data: { order: item.order },
        }),
      ),
    );

    // Return updated list
    return this.findAll();
  }

  /**
   * Toggle active status of a social link
   */
  async toggleActive(id: string): Promise<SocialLinkResponseDto> {
    const existing = await this.prisma.socialLink.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Social link with ID '${id}' not found`);
    }

    const socialLink = await this.prisma.socialLink.update({
      where: { id },
      data: { isActive: !existing.isActive },
    });

    return SocialLinkResponseDto.fromEntity(socialLink);
  }
}
