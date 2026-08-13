'use client';

import { useState, useEffect } from 'react';
import FormationForm from '@/components/admin/FormationForm';
import { createFormation, getCategories } from '@/lib/api/admin';
import type { CreateFormationDto } from '@/lib/types/admin';
import type { CategoryResponseDto } from '@/lib/types/admin/category';

export default function CreateFormationPage() {
  const [categories, setCategories] = useState<CategoryResponseDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (err) {
        console.error('Failed to load categories', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCategories();
  }, []);
  const handleSubmit = async (data: CreateFormationDto) => {
    await createFormation(data);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Nouvelle formation</h1>
        <p className="text-gray-600">Créez une nouvelle formation pour le centre</p>
      </div>
      {isLoading ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <FormationForm categories={categories} onSubmit={handleSubmit} />
      )}
    </div>
  );
}
