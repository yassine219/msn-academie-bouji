'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { Search } from 'lucide-react';
import { FormationGrid } from '@/components/formations';
import { FormationsFilterBar } from './FormationsFilterBar';
import { getFormations, getFormationsByCategory } from '@/lib/api/formations';
import type { FormationListItemDto, CategoryPublicResponseDto } from '@/lib/types';

interface FormationsClientPageProps {
  /** Initial data from server — avoids waterfall on first paint. */
  initialFormations: FormationListItemDto[];
  /** Pre-selected category slug from ?category= query param. Empty string = all. */
  initialCategory: string;
  categories: Pick<CategoryPublicResponseDto, 'id' | 'name' | 'slug'>[];
}

type SortValue = 'default' | 'az' | 'za' | 'price-asc' | 'price-desc';

function applySortAndSearch(
  formations: FormationListItemDto[],
  search: string,
  sort: SortValue
): FormationListItemDto[] {
  let result = [...formations];

  // Search filter — title and shortDescription
  const q = search.trim().toLowerCase();
  if (q) {
    result = result.filter(
      (f) =>
        f.title.toLowerCase().includes(q) ||
        (f.shortDescription ?? '').toLowerCase().includes(q)
    );
  }

  // Sort
  switch (sort) {
    case 'az':
      result.sort((a, b) => a.title.localeCompare(b.title, 'fr'));
      break;
    case 'za':
      result.sort((a, b) => b.title.localeCompare(a.title, 'fr'));
      break;
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    default:
      break; // keep API order
  }

  return result;
}

export function FormationsClientPage({
  initialFormations,
  initialCategory,
  categories,
}: FormationsClientPageProps) {
  const [allFormations, setAllFormations] = useState<FormationListItemDto[]>(initialFormations);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortValue>('default');
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Track whether component has mounted to skip initial fetch
  // (we already have initialFormations from the server)
  const [hasMounted, setHasMounted] = useState(false);

  const fetchByCategory = useCallback(async (slug: string) => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const data = slug
        ? await getFormationsByCategory(slug)
        : await getFormations();
      setAllFormations(data);
    } catch (e) {
      setFetchError(e instanceof Error ? e.message : 'Une erreur est survenue');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Re-fetch when category changes — but NOT on the initial mount
  useEffect(() => {
    if (!hasMounted) {
      setHasMounted(true);
      return;
    }
    // Reset search when switching category
    setSearch('');
    fetchByCategory(selectedCategory);
  }, [selectedCategory]); // eslint-disable-line react-hooks/exhaustive-deps

  // Apply search + sort client-side on already-fetched data
  const displayedFormations = useMemo(
    () => applySortAndSearch(allFormations, search, sort),
    [allFormations, search, sort]
  );

  // Skeleton loader — shown while fetching new category
  if (isLoading) {
    return (
      <div className="space-y-6">
        <FormationsFilterBar
          categories={categories}
          searchValue={search}
          onSearchChange={setSearch}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortValue={sort}
          onSortChange={(v) => setSort(v as SortValue)}
          resultCount={0}
          totalCount={0}
          isLoading
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" aria-busy="true" aria-label="Chargement des formations">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl border border-card-border overflow-hidden"
            >
              <div className="aspect-[16/10] bg-soft-stone animate-pulse" />
              <div className="p-5 space-y-3">
                <div className="h-4 bg-soft-stone rounded-md w-3/4 animate-pulse" />
                <div className="h-3 bg-soft-stone rounded-md w-full animate-pulse" />
                <div className="h-3 bg-soft-stone rounded-md w-2/3 animate-pulse" />
                <div className="pt-3 mt-3 border-t border-card-border flex justify-between">
                  <div className="h-3 bg-soft-stone rounded-md w-20 animate-pulse" />
                  <div className="h-3 bg-soft-stone rounded-md w-16 animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <FormationsFilterBar
        categories={categories}
        searchValue={search}
        onSearchChange={setSearch}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        sortValue={sort}
        onSortChange={(v) => setSort(v as SortValue)}
        resultCount={displayedFormations.length}
        totalCount={allFormations.length}
        isLoading={false}
      />

      {/* API fetch error */}
      {fetchError && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center" role="alert">
          <p className="text-sm font-medium text-error mb-3">
            Erreur de chargement : {fetchError}
          </p>
          <button
            onClick={() => fetchByCategory(selectedCategory)}
            className="text-sm font-medium text-deep-green underline underline-offset-2 hover:text-green-hover transition-colors"
          >
            Réessayer
          </button>
        </div>
      )}

      {/* Empty state — no results after search/filter */}
      {!fetchError && displayedFormations.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-soft-stone mb-5" aria-hidden="true">
            <Search className="w-7 h-7 text-muted" />
          </div>
          <h3 className="text-base font-semibold text-primary mb-2">
            Aucune formation trouvée
          </h3>
          <p className="text-sm text-muted max-w-sm leading-relaxed">
            Essayez avec d&apos;autres mots-clés ou effacez les filtres pour voir toutes les formations.
          </p>
        </div>
      )}

      {/* Formation grid — prices shown on this page */}
      {!fetchError && displayedFormations.length > 0 && (
        <FormationGrid formations={displayedFormations} showPrice={true} />
      )}
    </div>
  );
}
