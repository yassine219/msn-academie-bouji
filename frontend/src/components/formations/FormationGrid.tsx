import { FormationListItemDto } from '@/lib/types';
import { FormationCard } from './FormationCard';

interface FormationGridProps {
  formations: FormationListItemDto[];
  /** Forward showPrice to every card. Defaults to true (formations page). */
  showPrice?: boolean;
}

export function FormationGrid({ formations, showPrice = true }: FormationGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {formations.map((formation, index) => (
        <FormationCard
          key={formation.id}
          formation={formation}
          index={index}
          showPrice={showPrice}
        />
      ))}
    </div>
  );
}
