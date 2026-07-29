import { PrismaClient } from '@prisma/client';
import { formationsData } from './formation.seed';

const prisma = new PrismaClient();

export interface FormationCategorySeedData {
  formationId: string;
  categoryId: string;
}

/**
 * Build formation-category relationships from formation data
 */
export function getFormationCategoryRelations(): FormationCategorySeedData[] {
  const relations: FormationCategorySeedData[] = [];

  for (const formation of formationsData) {
    for (const categoryId of formation.categoryIds) {
      relations.push({
        formationId: formation.id,
        categoryId,
      });
    }
  }

  return relations;
}

export async function seedFormationCategories(): Promise<void> {
  console.log('🔗 Seeding formation-category relationships...');

  const relations = getFormationCategoryRelations();

  // Delete existing relationships for these formations first
  const formationIds = Array.from(new Set(relations.map((r) => r.formationId)));
  
  await prisma.formationCategory.deleteMany({
    where: {
      formationId: { in: formationIds },
    },
  });

  // Create new relationships
  for (const relation of relations) {
    await prisma.formationCategory.create({
      data: {
        formationId: relation.formationId,
        categoryId: relation.categoryId,
      },
    });
  }

  console.log(`✅ ${relations.length} formation-category relationships seeded`);
}

export async function cleanFormationCategories(): Promise<void> {
  const relations = getFormationCategoryRelations();
  const formationIds = Array.from(new Set(relations.map((r) => r.formationId)));

  await prisma.formationCategory.deleteMany({
    where: {
      formationId: { in: formationIds },
    },
  });
  console.log('🧹 Formation-category relationships cleaned');
}
