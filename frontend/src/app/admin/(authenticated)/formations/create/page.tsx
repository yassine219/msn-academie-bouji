'use client';

import FormationForm from '@/components/admin/FormationForm';
import { createFormation } from '@/lib/api/admin';
import type { CreateFormationDto } from '@/lib/types/admin';

export default function CreateFormationPage() {
  const handleSubmit = async (data: CreateFormationDto) => {
    await createFormation(data);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Nouvelle formation</h1>
        <p className="text-gray-600">Créez une nouvelle formation pour le centre</p>
      </div>
      <FormationForm onSubmit={handleSubmit} />
    </div>
  );
}
