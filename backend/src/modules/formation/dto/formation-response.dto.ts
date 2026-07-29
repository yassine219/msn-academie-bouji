import { Formation, FormationStatus } from '@prisma/client';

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

  constructor(formation: Formation) {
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
  }

  static fromEntity(formation: Formation): FormationResponseDto {
    return new FormationResponseDto(formation);
  }

  static fromEntities(formations: Formation[]): FormationResponseDto[] {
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

  constructor(formation: Formation) {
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
  }

  static fromEntity(formation: Formation): FormationPublicResponseDto {
    return new FormationPublicResponseDto(formation);
  }

  static fromEntities(formations: Formation[]): FormationPublicResponseDto[] {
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

  constructor(formation: Formation) {
    this.id = formation.id;
    this.title = formation.title;
    this.slug = formation.slug;
    this.shortDescription = formation.shortDescription;
    this.imageUrl = formation.imageUrl;
    this.duration = formation.duration;
    this.price = Number(formation.price);
    this.currency = formation.currency;
  }

  static fromEntity(formation: Formation): FormationListItemDto {
    return new FormationListItemDto(formation);
  }

  static fromEntities(formations: Formation[]): FormationListItemDto[] {
    return formations.map((f) => FormationListItemDto.fromEntity(f));
  }
}
