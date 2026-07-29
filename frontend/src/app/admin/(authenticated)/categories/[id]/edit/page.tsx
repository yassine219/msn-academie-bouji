'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import CategoryForm from '@/components/admin/CategoryForm';
import { getCategoryById, updateCategory } from '@/lib/api/admin';
import type { UpdateCategoryDto, CategoryResponseDto } from '@/lib/types/admin';
import { ApiError } from '@/lib/api/admin';

export default function EditCategoryPage() {
  const params = useParams();
  const id = params.id as string;
  const [category, setCategory] = useState<CategoryResponseDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const data = await getCategoryById(id);
        setCategory(data);
      } catch (err) {
        if (err instanceof ApiError) {
          setError(err.message);
        } else {
          setError('Erreur lors du chargement de la catégorie');
        }
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchCategory();
    }
  }, [id]);

  const handleSubmit = async (data: UpdateCategoryDto) => {
    await updateCategory(id, data);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
        {error}
      </div>
    );
  }

  if (!category) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-700">
        Catégorie non trouvée
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Modifier la catégorie</h1>
        <p className="text-gray-600">{category.name}</p>
      </div>
      <CategoryForm category={category} onSubmit={handleSubmit} isEdit />
    </div>
  );
}
