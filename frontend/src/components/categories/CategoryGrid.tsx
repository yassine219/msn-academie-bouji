import { CategoryPublicResponseDto } from '@/lib/types';
import { CategoryCard } from './CategoryCard';

interface CategoryGridProps {
  categories: CategoryPublicResponseDto[];
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {categories.map((category, index) => (
        <CategoryCard key={category.id} category={category} index={index} />
      ))}
    </div>
  );
}
