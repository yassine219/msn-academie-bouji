'use client';

import { Search, X, ChevronDown } from 'lucide-react';
import type { CategoryPublicResponseDto } from '@/lib/types';

interface FormationsFilterBarProps {
  categories: Pick<CategoryPublicResponseDto, 'id' | 'name' | 'slug'>[];
  searchValue: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (slug: string) => void;
  sortValue: string;
  onSortChange: (value: string) => void;
  resultCount: number;
  totalCount: number;
  isLoading?: boolean;
}

const SORT_OPTIONS = [
  { value: 'default',    label: 'Ordre par défaut' },
  { value: 'az',         label: 'Titre A → Z' },
  { value: 'za',         label: 'Titre Z → A' },
  { value: 'price-asc',  label: 'Prix croissant' },
  { value: 'price-desc', label: 'Prix décroissant' },
];

export function FormationsFilterBar({
  categories,
  searchValue,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortValue,
  onSortChange,
  resultCount,
  totalCount,
  isLoading = false,
}: FormationsFilterBarProps) {
  const isFiltered = searchValue.trim() !== '' || selectedCategory !== '';

  function handleReset() {
    onSearchChange('');
    onCategoryChange('');
    onSortChange('default');
  }

  return (
    <div className="space-y-3">
      {/* ── Filter controls ── */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

        {/* Search — full width on mobile, flex-1 on desktop */}
        <div className="relative flex-1">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="formation-search"
            type="search"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Rechercher une formation…"
            aria-label="Rechercher une formation"
            className="w-full h-11 pl-10 pr-10 rounded-xl border border-card-border bg-canvas text-sm text-primary placeholder:text-muted transition-colors duration-150 focus:outline-none focus:border-deep-green focus:ring-2 focus:ring-deep-green/15"
          />
          {searchValue && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-muted hover:text-primary transition-colors duration-150"
              aria-label="Effacer la recherche"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category + Sort
            Mobile: 2-column grid side by side
            Desktop (sm+): inline flex next to search */}
        <div className="grid grid-cols-2 gap-3 sm:flex sm:gap-3">

          {/* Category dropdown */}
          <div className="relative">
            <select
              id="formation-category"
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              aria-label="Filtrer par catégorie"
              className="w-full sm:w-52 h-11 pl-4 pr-9 rounded-xl border border-card-border bg-canvas text-sm text-primary appearance-none cursor-pointer transition-colors duration-150 focus:outline-none focus:border-deep-green focus:ring-2 focus:ring-deep-green/15"
            >
              <option value="">Toutes les catégories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
            <ChevronDown
              className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none"
              aria-hidden="true"
            />
          </div>

          {/* Sort dropdown */}
          <div className="relative">
            <select
              id="formation-sort"
              value={sortValue}
              onChange={(e) => onSortChange(e.target.value)}
              aria-label="Trier les formations"
              className="w-full sm:w-44 h-11 pl-4 pr-9 rounded-xl border border-card-border bg-canvas text-sm text-primary appearance-none cursor-pointer transition-colors duration-150 focus:outline-none focus:border-deep-green focus:ring-2 focus:ring-deep-green/15"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* ── Result count + reset ── */}
      <div className="flex items-center justify-between min-h-[1.5rem] text-sm">
        <p className="text-muted" aria-live="polite" aria-atomic="true">
          {isLoading ? (
            <span className="animate-pulse">Chargement…</span>
          ) : (
            <>
              <span className="font-semibold text-primary">{resultCount}</span>
              {' '}formation{resultCount !== 1 ? 's' : ''} trouvée{resultCount !== 1 ? 's' : ''}
              {isFiltered && totalCount !== resultCount && (
                <span className="text-muted"> sur {totalCount}</span>
              )}
            </>
          )}
        </p>

        {isFiltered && !isLoading && (
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 text-sm font-medium text-deep-green hover:text-green-hover transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-1 rounded-sm"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            Réinitialiser
          </button>
        )}
      </div>
    </div>
  );
}
