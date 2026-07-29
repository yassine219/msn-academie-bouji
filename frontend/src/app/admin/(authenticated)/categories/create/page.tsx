'use client';

import CategoryForm from '@/components/admin/CategoryForm';
import { createCategory } from '@/lib/api/admin';
import type { CreateCategoryDto } from '@/lib/types/admin';

export default function CreateCategoryPage() {
  const handleSubmit = async (data: CreateCategoryDto) => {
    await createCategory(data);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Nouvelle catégorie</h1>
        <p className="text-gray-600">Créez une nouvelle catégorie de formations</p>
      </div>
      <CategoryForm onSubmit={handleSubmit} />
    </div>
  );
}
