import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { Prisma, FormationStatus, CategoryStatus } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { generateSlug } from '../../shared/utils/slug.util';
import {
  CreateFormationDto,
  UpdateFormationDto,
  FormationResponseDto,
  FormationPublicResponseDto,
  FormationListItemDto,
  FormationQueryDto,
} from './dto';

@Injectable()
export class FormationService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Create a new formation
   */
  async create(dto: CreateFormationDto): Promise<FormationResponseDto> {
    // Generate slug from title if not provided
    const slug = dto.slug || generateSlug(dto.title);

    // Check for slug uniqueness
    const existingBySlug = await this.prisma.formation.findUnique({
      where: { slug },
    });

    if (existingBySlug) {
      throw new ConflictException(`Formation with slug '${slug}' already exists`);
    }

    const status = dto.status ?? FormationStatus.DRAFT;

    const formation = await this.prisma.formation.create({
      data: {
        title: dto.title,
        slug,
        shortDescription: dto.shortDescription,
        description: dto.description,
        imageUrl: dto.imageUrl,
        duration: dto.duration,
        prerequisites: dto.prerequisites,
        objectives: dto.objectives,
        targetAudience: dto.targetAudience,
        price: dto.price,
        currency: dto.currency ?? 'TND',
        status,
        publishedAt: status === FormationStatus.PUBLISHED ? new Date() : null,
        order: dto.order ?? 0,
        formationCategories: dto.categoryId
          ? {
              create: {
                categoryId: dto.categoryId,
              },
            }
          : undefined,
      },
      include: {
        formationCategories: {
          include: { category: true },
        },
      },
    });

    return FormationResponseDto.fromEntity(formation);
  }

  /**
   * Get all formations with optional filtering (admin)
   */
  async findAll(query?: FormationQueryDto): Promise<FormationResponseDto[]> {
    const where: Prisma.FormationWhereInput = {};

    if (query?.status !== undefined) {
      where.status = query.status;
    }

    if (query?.search) {
      where.OR = [
        { title: { contains: query.search, mode: 'insensitive' } },
        { shortDescription: { contains: query.search, mode: 'insensitive' } },
        { description: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    const formations = await this.prisma.formation.findMany({
      where,
      orderBy: { order: 'asc' },
      include: {
        formationCategories: {
          include: { category: true },
        },
      },
    });

    return FormationResponseDto.fromEntities(formations);
  }

  /**
   * Get all published formations for public display (list view)
   */
  async findAllPublic(query?: FormationQueryDto): Promise<FormationListItemDto[]> {
    const where: Prisma.FormationWhereInput = {
      status: FormationStatus.PUBLISHED,
    };

    if (query?.search) {
      where.OR = [
        { title: { contains: query.search, mode: 'insensitive' } },
        { shortDescription: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    const formations = await this.prisma.formation.findMany({
      where,
      orderBy: { order: 'asc' },
      include: {
        formationCategories: {
          include: { category: true },
        },
      },
    });

    return FormationListItemDto.fromEntities(formations);
  }

  /**
   * Get all published formations for public display (list view)
   */
  async findAllPublished(): Promise<FormationListItemDto[]> {
    const formations = await this.prisma.formation.findMany({
      where: {
        status: FormationStatus.PUBLISHED,
      },
      orderBy: { order: 'asc' },
      include: {
        formationCategories: {
          include: { category: true },
        },
      },
    });

    return FormationListItemDto.fromEntities(formations);
  }

  /**
   * Get published formations by category slug (public)
   */
  async findByCategorySlugPublic(categorySlug: string): Promise<FormationListItemDto[]> {
    // Find the category by slug (must be ACTIVE)
    const category = await this.prisma.category.findFirst({
      where: {
        slug: categorySlug,
        status: CategoryStatus.ACTIVE,
      },
    });

    if (!category) {
      throw new NotFoundException(`Category '${categorySlug}' not found`);
    }

    // Find all PUBLISHED formations linked to this category
    const formationCategories = await this.prisma.formationCategory.findMany({
      where: {
        categoryId: category.id,
        formation: {
          status: FormationStatus.PUBLISHED,
        },
      },
      include: {
        formation: {
          include: {
            formationCategories: {
              include: { category: true },
            },
          },
        },
      },
      orderBy: {
        formation: { order: 'asc' },
      },
    });

    const formations = formationCategories.map((fc) => fc.formation);
    return FormationListItemDto.fromEntities(formations);
  }

  /**
   * Get a single formation by ID
   */
  async findOne(id: string): Promise<FormationResponseDto> {
    const formation = await this.prisma.formation.findUnique({
      where: { id },
      include: {
        formationCategories: {
          include: { category: true },
        },
      },
    });

    if (!formation) {
      throw new NotFoundException(`Formation with ID '${id}' not found`);
    }

    return FormationResponseDto.fromEntity(formation);
  }

  /**
   * Get a single formation by slug
   */
  async findBySlug(slug: string): Promise<FormationResponseDto> {
    const formation = await this.prisma.formation.findUnique({
      where: { slug },
      include: {
        formationCategories: {
          include: { category: true },
        },
      },
    });

    if (!formation) {
      throw new NotFoundException(`Formation with slug '${slug}' not found`);
    }

    return FormationResponseDto.fromEntity(formation);
  }

  /**
   * Get a single published formation by slug (public)
   */
  async findBySlugPublic(slug: string): Promise<FormationPublicResponseDto> {
    const formation = await this.prisma.formation.findFirst({
      where: { slug, status: FormationStatus.PUBLISHED },
      include: {
        formationCategories: {
          include: { category: true },
        },
      },
    });

    if (!formation) {
      throw new NotFoundException(`Formation '${slug}' not found`);
    }

    return FormationPublicResponseDto.fromEntity(formation);
  }

  /**
   * Update a formation
   */
  async update(id: string, dto: UpdateFormationDto): Promise<FormationResponseDto> {
    // Check if exists
    const existing = await this.prisma.formation.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Formation with ID '${id}' not found`);
    }

    // If slug is being updated, check uniqueness
    if (dto.slug && dto.slug !== existing.slug) {
      const existingBySlug = await this.prisma.formation.findUnique({
        where: { slug: dto.slug },
      });

      if (existingBySlug) {
        throw new ConflictException(`Formation with slug '${dto.slug}' already exists`);
      }
    }

    const updateData: Prisma.FormationUpdateInput = {};

    if (dto.title !== undefined) updateData.title = dto.title;
    if (dto.slug !== undefined) updateData.slug = dto.slug;
    if (dto.shortDescription !== undefined) updateData.shortDescription = dto.shortDescription;
    if (dto.description !== undefined) updateData.description = dto.description;
    if (dto.imageUrl !== undefined) updateData.imageUrl = dto.imageUrl;
    if (dto.duration !== undefined) updateData.duration = dto.duration;
    if (dto.prerequisites !== undefined) updateData.prerequisites = dto.prerequisites;
    if (dto.objectives !== undefined) updateData.objectives = dto.objectives;
    if (dto.targetAudience !== undefined) updateData.targetAudience = dto.targetAudience;
    if (dto.price !== undefined) updateData.price = dto.price;
    if (dto.currency !== undefined) updateData.currency = dto.currency;
    if (dto.order !== undefined) updateData.order = dto.order;

    // Handle status changes
    if (dto.status !== undefined) {
      updateData.status = dto.status;
      // Set publishedAt when first published
      if (dto.status === FormationStatus.PUBLISHED && !existing.publishedAt) {
        updateData.publishedAt = new Date();
      }
    }

    if (dto.categoryId !== undefined) {
      updateData.formationCategories = {
        deleteMany: {},
      };
      if (dto.categoryId) {
        updateData.formationCategories.create = {
          categoryId: dto.categoryId,
        };
      }
    }

    const formation = await this.prisma.formation.update({
      where: { id },
      data: updateData,
      include: {
        formationCategories: {
          include: { category: true },
        },
      },
    });

    return FormationResponseDto.fromEntity(formation);
  }

  /**
   * Delete a formation
   */
  async remove(id: string): Promise<void> {
    const existing = await this.prisma.formation.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Formation with ID '${id}' not found`);
    }

    // FormationCategory entries will be cascade deleted via Prisma relation
    await this.prisma.formation.delete({
      where: { id },
    });
  }

  /**
   * Reorder formations
   */
  async reorder(
    items: Array<{ id: string; order: number }>,
  ): Promise<FormationResponseDto[]> {
    // Validate all IDs exist
    const ids = items.map((item) => item.id);
    const existingFormations = await this.prisma.formation.findMany({
      where: { id: { in: ids } },
    });

    if (existingFormations.length !== ids.length) {
      const foundIds = existingFormations.map((f) => f.id);
      const missingIds = ids.filter((id) => !foundIds.includes(id));
      throw new NotFoundException(
        `Formations not found: ${missingIds.join(', ')}`,
      );
    }

    // Update all in a transaction
    await this.prisma.$transaction(
      items.map((item) =>
        this.prisma.formation.update({
          where: { id: item.id },
          data: { order: item.order },
        }),
      ),
    );

    // Return updated list
    return this.findAll();
  }

  /**
   * Publish a formation (set status to PUBLISHED)
   */
  async publish(id: string): Promise<FormationResponseDto> {
    const existing = await this.prisma.formation.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Formation with ID '${id}' not found`);
    }

    const updateData: Prisma.FormationUpdateInput = {
      status: FormationStatus.PUBLISHED,
    };

    // Set publishedAt when first published
    if (!existing.publishedAt) {
      updateData.publishedAt = new Date();
    }

    const formation = await this.prisma.formation.update({
      where: { id },
      data: updateData,
      include: {
        formationCategories: {
          include: { category: true },
        },
      },
    });

    return FormationResponseDto.fromEntity(formation);
  }

  /**
   * Archive a formation (set status to ARCHIVED)
   */
  async archive(id: string): Promise<FormationResponseDto> {
    const existing = await this.prisma.formation.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Formation with ID '${id}' not found`);
    }

    const formation = await this.prisma.formation.update({
      where: { id },
      data: { status: FormationStatus.ARCHIVED },
      include: {
        formationCategories: {
          include: { category: true },
        },
      },
    });

    return FormationResponseDto.fromEntity(formation);
  }

  /**
   * Set formation to draft (set status to DRAFT)
   */
  async setDraft(id: string): Promise<FormationResponseDto> {
    const existing = await this.prisma.formation.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Formation with ID '${id}' not found`);
    }

    const formation = await this.prisma.formation.update({
      where: { id },
      data: { status: FormationStatus.DRAFT },
      include: {
        formationCategories: {
          include: { category: true },
        },
      },
    });

    return FormationResponseDto.fromEntity(formation);
  }

  /**
   * Check if slug is available
   */
  async isSlugAvailable(slug: string, excludeId?: string): Promise<boolean> {
    const existing = await this.prisma.formation.findUnique({
      where: { slug },
    });

    if (!existing) return true;
    if (excludeId && existing.id === excludeId) return true;
    return false;
  }
}
