import { Formation, FormationStatus } from '@prisma/client';

export type FormationWithCategories = Formation & {
  formationCategories?: {
    category: {
      id: string;
      name: string;
      slug: string;
    };
  }[];
};

export class FormationResponseDto {
  id: string;
  title: string;
  slug: string;
  shortDescription: string | null;
  description: string;
  imageUrl: string | null;
  duration: string | null;
  prerequisites: string | null;
  objectives: string | null;
  targetAudience: string | null;
  price: number;
  currency: string;
  status: FormationStatus;
  publishedAt: Date | null;
  order: number;
  createdAt: Date;
  updatedAt: Date;
  categories: { id: string; name: string; slug: string }[];

  constructor(formation: FormationWithCategories) {
    this.id = formation.id;
    this.title = formation.title;
    this.slug = formation.slug;
    this.shortDescription = formation.shortDescription;
    this.description = formation.description;
    this.imageUrl = formation.imageUrl;
    this.duration = formation.duration;
    this.prerequisites = formation.prerequisites;
    this.objectives = formation.objectives;
    this.targetAudience = formation.targetAudience;
    this.price = Number(formation.price);
    this.currency = formation.currency;
    this.status = formation.status;
    this.publishedAt = formation.publishedAt;
    this.order = formation.order;
    this.createdAt = formation.createdAt;
    this.updatedAt = formation.updatedAt;
    
    this.categories = formation.formationCategories?.map(fc => ({
      id: fc.category.id,
      name: fc.category.name,
      slug: fc.category.slug,
    })) || [];
  }

  static fromEntity(formation: FormationWithCategories): FormationResponseDto {
    return new FormationResponseDto(formation);
  }

  static fromEntities(formations: FormationWithCategories[]): FormationResponseDto[] {
    return formations.map((f) => FormationResponseDto.fromEntity(f));
  }
}

/**
 * Simplified public response for frontend display
 */
export class FormationPublicResponseDto {
  id: string;
  title: string;
  slug: string;
  shortDescription: string | null;
  description: string;
  imageUrl: string | null;
  duration: string | null;
  prerequisites: string | null;
  objectives: string | null;
  targetAudience: string | null;
  price: number;
  currency: string;
  categoryId: string | null;
  categoryName: string | null;
  categorySlug: string | null;

  constructor(formation: FormationWithCategories) {
    this.id = formation.id;
    this.title = formation.title;
    this.slug = formation.slug;
    this.shortDescription = formation.shortDescription;
    this.description = formation.description;
    this.imageUrl = formation.imageUrl;
    this.duration = formation.duration;
    this.prerequisites = formation.prerequisites;
    this.objectives = formation.objectives;
    this.targetAudience = formation.targetAudience;
    this.price = Number(formation.price);
    this.currency = formation.currency;
    
    const firstCategory = formation.formationCategories?.[0]?.category;
    this.categoryId = firstCategory?.id || null;
    this.categoryName = firstCategory?.name || null;
    this.categorySlug = firstCategory?.slug || null;
  }

  static fromEntity(formation: FormationWithCategories): FormationPublicResponseDto {
    return new FormationPublicResponseDto(formation);
  }

  static fromEntities(formations: FormationWithCategories[]): FormationPublicResponseDto[] {
    return formations.map((f) => FormationPublicResponseDto.fromEntity(f));
  }
}

/**
 * List item response (minimal data for listings)
 */
export class FormationListItemDto {
  id: string;
  title: string;
  slug: string;
  shortDescription: string | null;
  imageUrl: string | null;
  duration: string | null;
  price: number;
  currency: string;
  categoryId: string | null;
  categoryName: string | null;
  categorySlug: string | null;

  constructor(formation: FormationWithCategories) {
    this.id = formation.id;
    this.title = formation.title;
    this.slug = formation.slug;
    this.shortDescription = formation.shortDescription;
    this.imageUrl = formation.imageUrl;
    this.duration = formation.duration;
    this.price = Number(formation.price);
    this.currency = formation.currency;
    
    const firstCategory = formation.formationCategories?.[0]?.category;
    this.categoryId = firstCategory?.id || null;
    this.categoryName = firstCategory?.name || null;
    this.categorySlug = firstCategory?.slug || null;
  }

  static fromEntity(formation: FormationWithCategories): FormationListItemDto {
    return new FormationListItemDto(formation);
  }

  static fromEntities(formations: FormationWithCategories[]): FormationListItemDto[] {
    return formations.map((f) => FormationListItemDto.fromEntity(f));
  }
}
