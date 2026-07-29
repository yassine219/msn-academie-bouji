import { FormationCategory } from '@prisma/client';

export class FormationCategoryResponseDto {
  id: string;
  formationId: string;
  categoryId: string;
  createdAt: Date;

  constructor(formationCategory: FormationCategory) {
    this.id = formationCategory.id;
    this.formationId = formationCategory.formationId;
    this.categoryId = formationCategory.categoryId;
    this.createdAt = formationCategory.createdAt;
  }

  static fromEntity(formationCategory: FormationCategory): FormationCategoryResponseDto {
    return new FormationCategoryResponseDto(formationCategory);
  }

  static fromEntities(formationCategories: FormationCategory[]): FormationCategoryResponseDto[] {
    return formationCategories.map((fc) => FormationCategoryResponseDto.fromEntity(fc));
  }
}
