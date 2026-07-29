import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { Prisma, CategoryStatus } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { generateSlug } from '../../shared/utils/slug.util';
import {
  CreateCategoryDto,
  UpdateCategoryDto,
  CategoryResponseDto,
  CategoryPublicResponseDto,
  CategoryQueryDto,
} from './dto';

@Injectable()
export class CategoryService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Create a new category
   */
  async create(dto: CreateCategoryDto): Promise<CategoryResponseDto> {
    // Generate slug from name if not provided
    const slug = dto.slug || generateSlug(dto.name);

    // Check for slug uniqueness
    const existingBySlug = await this.prisma.category.findUnique({
      where: { slug },
    });

    if (existingBySlug) {
      throw new ConflictException(`Category with slug '${slug}' already exists`);
    }

    const category = await this.prisma.category.create({
      data: {
        name: dto.name,
        slug,
        description: dto.description,
        imageUrl: dto.imageUrl,
        order: dto.order ?? 0,
        status: dto.status ?? CategoryStatus.ACTIVE,
      },
    });

    return CategoryResponseDto.fromEntity(category);
  }

  /**
   * Get all categories with optional filtering (admin)
   */
  async findAll(query?: CategoryQueryDto): Promise<CategoryResponseDto[]> {
    const where: Prisma.CategoryWhereInput = {};

    if (query?.status !== undefined) {
      where.status = query.status;
    }

    if (query?.search) {
      where.OR = [
        { name: { contains: query.search, mode: 'insensitive' } },
        { description: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    const categories = await this.prisma.category.findMany({
      where,
      orderBy: { order: 'asc' },
    });

    return CategoryResponseDto.fromEntities(categories);
  }

  /**
   * Get all active categories for public display
   */
  async findAllPublic(): Promise<CategoryPublicResponseDto[]> {
    const categories = await this.prisma.category.findMany({
      where: { status: CategoryStatus.ACTIVE },
      orderBy: { order: 'asc' },
    });

    return CategoryPublicResponseDto.fromEntities(categories);
  }

  /**
   * Get a single category by ID
   */
  async findOne(id: string): Promise<CategoryResponseDto> {
    const category = await this.prisma.category.findUnique({
      where: { id },
    });

    if (!category) {
      throw new NotFoundException(`Category with ID '${id}' not found`);
    }

    return CategoryResponseDto.fromEntity(category);
  }

  /**
   * Get a single category by slug
   */
  async findBySlug(slug: string): Promise<CategoryResponseDto> {
    const category = await this.prisma.category.findUnique({
      where: { slug },
    });

    if (!category) {
      throw new NotFoundException(`Category with slug '${slug}' not found`);
    }

    return CategoryResponseDto.fromEntity(category);
  }

  /**
   * Get a single active category by slug (public)
   */
  async findBySlugPublic(slug: string): Promise<CategoryPublicResponseDto> {
    const category = await this.prisma.category.findFirst({
      where: { slug, status: CategoryStatus.ACTIVE },
    });

    if (!category) {
      throw new NotFoundException(`Category '${slug}' not found`);
    }

    return CategoryPublicResponseDto.fromEntity(category);
  }

  /**
   * Update a category
   */
  async update(id: string, dto: UpdateCategoryDto): Promise<CategoryResponseDto> {
    // Check if exists
    const existing = await this.prisma.category.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Category with ID '${id}' not found`);
    }

    // If slug is being updated, check uniqueness
    if (dto.slug && dto.slug !== existing.slug) {
      const existingBySlug = await this.prisma.category.findUnique({
        where: { slug: dto.slug },
      });

      if (existingBySlug) {
        throw new ConflictException(`Category with slug '${dto.slug}' already exists`);
      }
    }

    const updateData: Prisma.CategoryUpdateInput = {};

    if (dto.name !== undefined) updateData.name = dto.name;
    if (dto.slug !== undefined) updateData.slug = dto.slug;
    if (dto.description !== undefined) updateData.description = dto.description;
    if (dto.imageUrl !== undefined) updateData.imageUrl = dto.imageUrl;
    if (dto.order !== undefined) updateData.order = dto.order;
    if (dto.status !== undefined) updateData.status = dto.status;

    const category = await this.prisma.category.update({
      where: { id },
      data: updateData,
    });

    return CategoryResponseDto.fromEntity(category);
  }

  /**
   * Delete a category
   */
  async remove(id: string): Promise<void> {
    const existing = await this.prisma.category.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Category with ID '${id}' not found`);
    }

    // Note: FormationCategory entries will be cascade deleted via Prisma relation
    await this.prisma.category.delete({
      where: { id },
    });
  }

  /**
   * Reorder categories
   */
  async reorder(
    items: Array<{ id: string; order: number }>,
  ): Promise<CategoryResponseDto[]> {
    // Validate all IDs exist
    const ids = items.map((item) => item.id);
    const existingCategories = await this.prisma.category.findMany({
      where: { id: { in: ids } },
    });

    if (existingCategories.length !== ids.length) {
      const foundIds = existingCategories.map((cat) => cat.id);
      const missingIds = ids.filter((id) => !foundIds.includes(id));
      throw new NotFoundException(
        `Categories not found: ${missingIds.join(', ')}`,
      );
    }

    // Update all in a transaction
    await this.prisma.$transaction(
      items.map((item) =>
        this.prisma.category.update({
          where: { id: item.id },
          data: { order: item.order },
        }),
      ),
    );

    // Return updated list
    return this.findAll();
  }

  /**
   * Toggle active status
   */
  async toggleActive(id: string): Promise<CategoryResponseDto> {
    const existing = await this.prisma.category.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Category with ID '${id}' not found`);
    }

    const newStatus = existing.status === CategoryStatus.ACTIVE 
      ? CategoryStatus.INACTIVE 
      : CategoryStatus.ACTIVE;

    const category = await this.prisma.category.update({
      where: { id },
      data: { status: newStatus },
    });

    return CategoryResponseDto.fromEntity(category);
  }

  /**
   * Check if slug is available
   */
  async isSlugAvailable(slug: string, excludeId?: string): Promise<boolean> {
    const existing = await this.prisma.category.findUnique({
      where: { slug },
    });

    if (!existing) return true;
    if (excludeId && existing.id === excludeId) return true;
    return false;
  }
}
