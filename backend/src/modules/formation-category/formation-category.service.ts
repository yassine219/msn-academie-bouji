import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import {
  AttachCategoryDto,
  BulkReplaceCategoriesDto,
  FormationCategoryResponseDto,
} from './dto';

@Injectable()
export class FormationCategoryService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Attach a category to a formation
   */
  async attachCategory(dto: AttachCategoryDto): Promise<FormationCategoryResponseDto> {
    // Validate formation exists
    const formation = await this.prisma.formation.findUnique({
      where: { id: dto.formationId },
    });

    if (!formation) {
      throw new NotFoundException(`Formation with ID '${dto.formationId}' not found`);
    }

    // Validate category exists
    const category = await this.prisma.category.findUnique({
      where: { id: dto.categoryId },
    });

    if (!category) {
      throw new NotFoundException(`Category with ID '${dto.categoryId}' not found`);
    }

    // Check for existing link (unique constraint)
    const existingLink = await this.prisma.formationCategory.findUnique({
      where: {
        formationId_categoryId: {
          formationId: dto.formationId,
          categoryId: dto.categoryId,
        },
      },
    });

    if (existingLink) {
      throw new ConflictException(
        `Category '${category.name}' is already attached to formation '${formation.title}'`,
      );
    }

    const formationCategory = await this.prisma.formationCategory.create({
      data: {
        formationId: dto.formationId,
        categoryId: dto.categoryId,
      },
    });

    return FormationCategoryResponseDto.fromEntity(formationCategory);
  }

  /**
   * Detach a category from a formation
   */
  async detachCategory(formationId: string, categoryId: string): Promise<void> {
    // Validate formation exists
    const formation = await this.prisma.formation.findUnique({
      where: { id: formationId },
    });

    if (!formation) {
      throw new NotFoundException(`Formation with ID '${formationId}' not found`);
    }

    // Check if link exists
    const existingLink = await this.prisma.formationCategory.findUnique({
      where: {
        formationId_categoryId: {
          formationId,
          categoryId,
        },
      },
    });

    if (!existingLink) {
      throw new NotFoundException(
        `Category is not attached to this formation`,
      );
    }

    await this.prisma.formationCategory.delete({
      where: {
        formationId_categoryId: {
          formationId,
          categoryId,
        },
      },
    });
  }

  /**
   * Bulk replace all categories for a formation (atomic transaction)
   * Removes all existing categories and adds the new ones
   */
  async bulkReplaceCategories(
    dto: BulkReplaceCategoriesDto,
  ): Promise<FormationCategoryResponseDto[]> {
    // Validate formation exists
    const formation = await this.prisma.formation.findUnique({
      where: { id: dto.formationId },
    });

    if (!formation) {
      throw new NotFoundException(`Formation with ID '${dto.formationId}' not found`);
    }

    // Validate all categories exist (if any provided)
    if (dto.categoryIds.length > 0) {
      const categories = await this.prisma.category.findMany({
        where: { id: { in: dto.categoryIds } },
      });

      if (categories.length !== dto.categoryIds.length) {
        const foundIds = categories.map((c) => c.id);
        const missingIds = dto.categoryIds.filter((id) => !foundIds.includes(id));
        throw new BadRequestException(
          `Categories not found: ${missingIds.join(', ')}`,
        );
      }
    }

    // Perform atomic transaction: delete all existing + create new
    const newLinks = await this.prisma.$transaction(async (tx) => {
      // Delete all existing links for this formation
      await tx.formationCategory.deleteMany({
        where: { formationId: dto.formationId },
      });

      // Create new links (if any)
      if (dto.categoryIds.length > 0) {
        await tx.formationCategory.createMany({
          data: dto.categoryIds.map((categoryId) => ({
            formationId: dto.formationId,
            categoryId,
          })),
        });
      }

      // Return the newly created links
      return tx.formationCategory.findMany({
        where: { formationId: dto.formationId },
      });
    });

    return FormationCategoryResponseDto.fromEntities(newLinks);
  }
}
