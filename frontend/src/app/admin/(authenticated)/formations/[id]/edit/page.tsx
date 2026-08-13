'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import FormationForm from '@/components/admin/FormationForm';
import { getFormationById, updateFormation, getCategories } from '@/lib/api/admin';
import type { UpdateFormationDto, FormationResponseDto } from '@/lib/types/admin';
import type { CategoryResponseDto } from '@/lib/types/admin/category';
import { ApiError } from '@/lib/api/admin';

export default function EditFormationPage() {
  const params = useParams();
  const id = params.id as string;
  const [formation, setFormation] = useState<FormationResponseDto | null>(null);
  const [categories, setCategories] = useState<CategoryResponseDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [formationData, categoriesData] = await Promise.all([
          getFormationById(id),
          getCategories(),
        ]);
        setFormation(formationData);
        setCategories(categoriesData);
      } catch (err) {
        if (err instanceof ApiError) {
          setError(err.message);
        } else {
          setError('Erreur lors du chargement de la formation');
        }
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id]);

  const handleSubmit = async (data: UpdateFormationDto) => {
    await updateFormation(id, data);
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

  if (!formation) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-700">
        Formation non trouvée
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Modifier la formation</h1>
        <p className="text-gray-600">{formation.title}</p>
      </div>
      <FormationForm formation={formation} categories={categories} onSubmit={handleSubmit} isEdit />
    </div>
  );
}
