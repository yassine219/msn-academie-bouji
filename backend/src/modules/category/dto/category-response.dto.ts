import { Category, CategoryStatus } from '@prisma/client';

export class CategoryResponseDto {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  order: number;
  status: CategoryStatus;
  createdAt: Date;
  updatedAt: Date;

  constructor(category: Category) {
    this.id = category.id;
    this.name = category.name;
    this.slug = category.slug;
    this.description = category.description;
    this.imageUrl = category.imageUrl;
    this.order = category.order;
    this.status = category.status;
    this.createdAt = category.createdAt;
    this.updatedAt = category.updatedAt;
  }

  static fromEntity(category: Category): CategoryResponseDto {
    return new CategoryResponseDto(category);
  }

  static fromEntities(categories: Category[]): CategoryResponseDto[] {
    return categories.map((c) => CategoryResponseDto.fromEntity(c));
  }
}

/**
 * Simplified public response for frontend display
 */
export class CategoryPublicResponseDto {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;

  constructor(category: Category) {
    this.id = category.id;
    this.name = category.name;
    this.slug = category.slug;
    this.description = category.description;
    this.imageUrl = category.imageUrl;
  }

  static fromEntity(category: Category): CategoryPublicResponseDto {
    return new CategoryPublicResponseDto(category);
  }

  static fromEntities(categories: Category[]): CategoryPublicResponseDto[] {
    return categories.map((c) => CategoryPublicResponseDto.fromEntity(c));
  }
}
